import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getGeoProfile, renderGeoText } from '../src/data/geo-profile.ts';
import { COMPANY_FACTS } from '../src/data/company-facts.ts';
import { SITE, ORG_ID } from '../src/lib/seo.ts';
import { getSourcingCopy } from '../src/data/sourcing-i18n.ts';
import robots from '../src/app/robots.ts';
import { getDevelopmentFaqs, getManufacturingAnswers, getOemFaqs } from '../src/data/manufacturing-answers.ts';
import { getOemCopy } from '../src/data/oem-i18n.ts';
import { certifications } from '../src/data/certifications.ts';
import { routing } from '../src/i18n/routing.ts';

const retiredClaims = /85%|below 1%|Disney Paw Patrol|迪士尼汪汪队|unlimited revisions|不限修改|until you are satisfied|直到满意为止|most recommended|most trusted|一件代发|within 20 days|加急20天/i;
const retiredManufacturingClaims = /ODM design (?:is )?free|ODM 设计费免费|设计阶段对达到 MOQ 的客户免费|30-40%|20-25 days|20-25 天|Simple modifications can be as fast as 5 days|简单改款最快 5 天|100% (?:final|pre-shipment) inspection|Certificate available on request|证书可应需提供|The factory is BSCI and ISO 9001 certified|工厂通过 BSCI 与 ISO 9001 认证|products meet ASTM F963|产品满足 ASTM F963|每单附带带照片的检验报告|covered by product liability insurance/i;

function visibleText(html) {
  const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<!--[^]*?-->/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (_, key) => key.startsWith('#') ? String.fromCodePoint(parseInt(key.slice(key[1].toLowerCase() === 'x' ? 2 : 1), key[1].toLowerCase() === 'x' ? 16 : 10)) : entities[key.toLowerCase()])
    .replace(/\s+/g, ' ').trim();
}

function jsonLd(html) {
  return [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => {
    const data = JSON.parse(match[1]);
    return data['@graph'] ?? [data];
  });
}

export async function validateGeoProfile(base) {
  let checks = 0;
  const check = (condition, message) => { assert.ok(condition, message); checks += 1; };
  const variants = [
    { path: '/llms.txt', locale: 'en', full: false },
    { path: '/llms-full.txt', locale: 'en', full: true },
    { path: '/llms-zh.txt', locale: 'zh', full: false },
  ];
  for (const locale of ['en', 'zh']) {
    const p = getGeoProfile(locale);
    check(p.questions.length === 6, `${locale}: expected six procurement answers`);
    check(new Set(p.questions.map(q => q.id)).size === p.questions.length, `${locale}: duplicate answer anchors`);
    check(p.summary === getSourcingCopy(locale).citable, `${locale}: homepage/OEM summary drift`);
    const sampleTime = locale === 'zh' ? COMPANY_FACTS.sampleLeadTimeZh : COMPANY_FACTS.sampleLeadTime;
    const productionTime = locale === 'zh' ? COMPANY_FACTS.productionLeadTimeZh : COMPANY_FACTS.productionLeadTime;
    check(p.summary.includes(sampleTime) && p.questions.find(q => q.id === 'sampling').a.includes(sampleTime), `${locale}: sampling time drift`);
    check(p.summary.includes(productionTime) && p.questions.find(q => q.id === 'lead-time').a.includes(productionTime), `${locale}: production time drift`);
    for (const tier of COMPANY_FACTS.moqTiers) check(p.questions[0].a.includes(tier.pcs.toLocaleString('en-US')), `${locale}: missing MOQ tier`);
    check(p.facts.some(f => f.value.includes(`${COMPANY_FACTS.designTeam}+`)), `${locale}: design-team figure drift`);
    check(!retiredClaims.test(JSON.stringify(p)), `${locale}: unsupported claim returned`);
  }
  check(getGeoProfile('ja').summary === getGeoProfile('en').summary, 'Fallback language must stay English');
  for (const variant of variants) {
    const text = renderGeoText(variant.locale, variant.full);
    check(!retiredClaims.test(text), `${variant.path}: retired claim returned`);
    check(!text.includes('/custom-plush-manufacturer'), `${variant.path}: canonical alias promoted`);
    check(text.includes(`${SITE.url}/${variant.locale}/about`), `${variant.path}: missing visible source page`);
    check(text.includes(SITE.email) && text.includes(SITE.legalName), `${variant.path}: entity/contact drift`);
  }
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'GPTBot']) {
    const rule = robots().rules.find(rule => rule.userAgent === bot);
    check(rule?.allow === '/' && rule?.disallow === '/api/', `${bot}: existing permissions changed`);
  }
  for (const locale of ['en', 'zh']) {
    const answers = getManufacturingAnswers(locale);
    const oem = getOemCopy(locale);
    const development = getDevelopmentFaqs(locale);
    check(oem.faqs.length === 7 && development.length === 8, `${locale}: manufacturing question count changed`);
    check(JSON.stringify(oem.faqs) === JSON.stringify(getOemFaqs(locale)), `${locale}: OEM answer drift`);
    check(oem.faqs[0].a === answers.moq && development[2].a === answers.moq, `${locale}: MOQ answer drift`);
    check(development[3].a.includes(answers.sampling) && development[3].a.includes(answers.delivery), `${locale}: development timing drift`);
    for (const copy of [oem, development]) {
      check(!retiredClaims.test(JSON.stringify(copy)), `${locale}: retired claim in manufacturing data`);
      check(!retiredManufacturingClaims.test(JSON.stringify(copy)), `${locale}: unverified manufacturing promise returned`);
    }
  }

  if (!base) {
    console.log(`GEO profile validation passed (${checks} source checks). Pass a base URL to verify deployed HTML and resources.`);
    return;
  }

  const cache = new Map();
  async function get(path, userAgent) {
    const key = `${path}|${userAgent ?? ''}`;
    if (cache.has(key)) return cache.get(key);
    const response = await fetch(new URL(path, base), {redirect: 'manual', signal: AbortSignal.timeout(30000), headers: userAgent ? {'User-Agent': userAgent} : {}});
    check(response.status === 200, `${key}: expected 200, got ${response.status}`);
    check(!/noindex/i.test(response.headers.get('x-robots-tag') ?? ''), `${key}: unexpected header noindex`);
    const result = {text: await response.text(), type: response.headers.get('content-type')};
    cache.set(key, result);
    return result;
  }

  for (const variant of variants) {
    const actual = await get(variant.path);
    check(actual.type?.includes('text/plain') && actual.type?.includes('utf-8'), `${variant.path}: wrong text encoding`);
    check(actual.text === renderGeoText(variant.locale, variant.full), `${variant.path}: deployed text differs from shared source`);
    const links = [...actual.text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => new URL(match[1]));
    for (const link of links) {
      check(link.origin === SITE.url, `${variant.path}: unexpected link host`);
      const page = await get(link.pathname);
      if (link.hash) check(page.text.includes(`id="${link.hash.slice(1)}"`), `${variant.path}: missing source anchor`);
    }
  }

  for (const locale of ['en', 'zh']) {
    const p = getGeoProfile(locale);
    const path = `/${locale}/about`;
    const html = (await get(path)).text;
    const text = visibleText(html);
    check(!retiredClaims.test(text), `${path}: retired claim returned in visible page`);
    check(text.includes(p.summary) && text.includes(p.scope), `${path}: summary or evidence boundary missing in server HTML`);
    check(html.includes(`rel="canonical" href="${SITE.url}${path}"`), `${path}: wrong canonical`);
    check(!/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), `${path}: unexpected meta noindex`);
    for (const fact of p.facts) check(text.includes(fact.value), `${path}: missing visible fact ${fact.label}`);
    const data = jsonLd(html);
    const about = data.filter(d => d['@type'] === 'AboutPage');
    check(about.length === 1 && about[0].about['@id'] === ORG_ID, `${path}: entity identity mismatch`);
    const faq = data.filter(d => d['@type'] === 'FAQPage');
    check(faq.length === 1 && faq[0].mainEntity.length === p.questions.length, `${path}: missing or duplicate FAQ schema`);
    for (const question of p.questions) {
      check(text.includes(question.q) && text.includes(question.a), `${path}: answer not visible: ${question.id}`);
      check(html.includes(`id="sourcing-${question.id}"`), `${path}: answer anchor missing`);
      check(faq[0].mainEntity.some(q => q.name === question.q && q.acceptedAnswer.text === question.a), `${path}: FAQ schema drift: ${question.id}`);
    }
    for (const suffix of ['', '/oem-plush-manufacturer']) {
      const page = (await get(`/${locale}${suffix}`)).text;
      check(visibleText(page).includes(p.summary), `${locale}${suffix}: summary mismatch`);
      check(page.includes(`href="/${locale}/about#company-profile"`), `${locale}${suffix}: missing company profile link`);
    }

    for (const [suffix, faqs] of [['/oem-odm', getDevelopmentFaqs(locale)], ['/oem-plush-manufacturer', getOemFaqs(locale)]]) {
      const path = `/${locale}${suffix}`;
      const html = (await get(path)).text;
      const text = visibleText(html);
      const schema = jsonLd(html).filter(node => node['@type'] === 'FAQPage');
      check(schema.length === 1 && schema[0].mainEntity.length === faqs.length, `${path}: missing or duplicate manufacturing FAQ schema`);
      check(!retiredClaims.test(text) && !retiredManufacturingClaims.test(text), `${path}: retired manufacturing claim in visible HTML`);
      check(!retiredClaims.test(JSON.stringify(schema)) && !retiredManufacturingClaims.test(JSON.stringify(schema)), `${path}: retired promise in FAQ schema`);
      check(html.includes(`rel="canonical" href="${SITE.url}${path}"`), `${path}: manufacturing canonical mismatch`);
      const breadcrumbs = jsonLd(html).filter(node => node['@type'] === 'BreadcrumbList');
      check(breadcrumbs.length === 1 && breadcrumbs[0].itemListElement.at(-1).item === `${SITE.url}${path}`, `${path}: missing or duplicate breadcrumb destination`);
      for (const faq of faqs) {
        check(text.includes(faq.q) && text.includes(faq.a), `${path}: procurement question or answer not visible: ${faq.q}`);
        check(schema[0].mainEntity.some(q => q.name === faq.q && q.acceptedAnswer.text === faq.a), `${path}: procurement FAQ/JSON-LD drift`);
      }
      if (suffix === '/oem-odm') {
        for (const link of ['/rfq-template', '/about#company-profile', '/safety-certifications']) {
          check(html.includes(`href="/${locale}${link}"`), `${path}: missing buyer resource link ${link}`);
        }
      }
    }
    for (const suffix of ['/oem-plush-manufacturer', '/oem-odm', '/safety-certifications']) {
      const path = `/${locale}${suffix}`;
      const html = (await get(path)).text;
      check(html.includes('data-document-verification'), `${path}: missing verification component`);
      const text = visibleText(html);
      check(!/Certificate available on request|证书可应需提供/i.test(text), `${path}: missing evidence treated as available`);
      check(text.includes(locale === 'zh' ? '不代表欧盟机构批准' : 'not approval by an EU authority'), `${path}: missing CE distinction`);
      for (const c of certifications) {
        if (c.guidanceUrl) check(html.includes(`href="${c.guidanceUrl.replaceAll('&', '&amp;')}"`), `${path}: missing official guidance for ${c.id}`);
      }
      if (certifications.every(c => !c.pdfUrl)) check(!/View supporting document \(PDF\)|查看项目文件 \(PDF\)/.test(text), `${path}: invented document download`);
    }
  }

  for (const locale of routing.locales.filter(locale => !['en', 'zh'].includes(locale))) {
    for (const suffix of ['/oem-odm', '/oem-plush-manufacturer']) {
      const html = (await get(`/${locale}${suffix}`)).text;
      check(/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), `${locale}${suffix}: noindex policy changed`);
      check(html.includes(`rel="canonical" href="${SITE.url}/en${suffix}"`), `${locale}${suffix}: fallback canonical changed`);
    }
  }

  for (const locale of routing.locales) {
    const path = `/${locale}/rfq-template`;
    const html = (await get(path)).text;
    const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
    const downloads = anchors.filter(anchor => /\sdownload(?:=|\s|>)/.test(anchor));
    check(anchors.some(anchor => anchor.includes('data-rfq-link="contact"') && anchor.includes(`href="/${locale}/contact"`)), `${path}: RFQ contact CTA has wrong locale`);
    const contact = (await get(`/${locale}/contact`)).text;
    const contactLinks = [...contact.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
    check(contactLinks.some(anchor => anchor.includes('data-rfq-link="template"') && anchor.includes(`href="/${locale}/rfq-template"`)), `${locale}/contact: RFQ resource CTA has wrong locale`);
    check(downloads.length === 1, `${path}: expected one visible download link`);
    const href = downloads[0].match(/\shref="([^"]+)"/)?.[1];
    const expected = `/downloads/lovelyjoy-plush-rfq-template-${locale === 'zh' ? 'zh' : 'en'}.csv`;
    check(href === expected, `${path}: download URL localized or changed: ${href}`);
    const csv = await get(href);
    check(/text\/csv.*charset=utf-8/i.test(csv.type ?? ''), `${path}: download is not UTF-8 CSV`);
    const source = await readFile(new URL(`../public${expected}`, import.meta.url), 'utf8');
    check(csv.text === source && csv.text.split('\n').length > 5, `${path}: download differs from the complete RFQ template`);
  }

  const botRules = (await get('/robots.txt')).text;
  for (const bot of ['Googlebot', 'OAI-SearchBot', 'PerplexityBot']) {
    check(botRules.includes(`User-Agent: ${bot}\nAllow: /\nDisallow: /api/`), `${bot}: production robots rule mismatch`);
    const result = await get('/en/about', bot);
    check(visibleText(result.text).includes(getGeoProfile('en').summary), `${bot}: profile missing in user-agent probe`);
  }
  console.log(`GEO profile validation passed: ${checks} checks, ${cache.size} HTTP probes. Target: ${base}. User-agent probes do not prove retrieval from official crawler IPs or AI citations.`);
}
