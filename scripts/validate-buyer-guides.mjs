import assert from 'node:assert/strict';
import { buyerGuides, quoteGuides } from '../src/data/buyer-guides.ts';
import { productionGuides } from '../src/data/production-guides.ts';
import { existsSync } from 'node:fs';
import { getPostCopy, getPostIndexableLocales, isPostIndexableLocale, posts } from '../src/data/posts.ts';
import { COMPANY_FACTS } from '../src/data/company-facts.ts';
import { SITE } from '../src/lib/seo.ts';
import { routing } from '../src/i18n/routing.ts';

let checks = 0;
const check = (condition, message) => { assert.ok(condition, message); checks += 1; };
const base = process.argv.find(arg => /^https?:\/\//.test(arg));
const workflowSections = {
  'ai-image-to-plush-sample': ['ai-image-limit', 'buyer-inputs', 'feasibility-review', 'development-workflow', 'lovelyjoy-advantages', 'sample-revision', 'rights-compliance', 'ai-image-rfq'],
  'plush-fabric-selection-guide': ['fabric-use-case', 'fabric-properties', 'fabric-options', 'decoration-match', 'swatch-approval', 'fabric-production-control', 'fabric-rfq'],
  'plush-embroidery-applique-printing-guide': ['artwork-detail-map', 'decoration-comparison', 'embroidery-review', 'applique-review', 'printing-review', 'combined-methods', 'decoration-approval', 'decoration-rfq'],
  'custom-plush-production-timeline-guide': ['timeline-start', 'timeline-stages', 'sampling-clock', 'production-clock', 'testing-shipping', 'delay-risks', 'fixed-date-plan', 'timeline-rfq'],
  'custom-plush-artwork-checklist': ['reference-views', 'measurement-points', 'material-map', 'design-priorities', 'brief-example', 'file-handoff'],
  'plush-sample-approval-checklist': ['review-reference', 'physical-review', 'sample-checklist', 'revision-log', 'approval-gates', 'approval-record'],
  'plush-toy-packaging-label-checklist': ['packaging-layers', 'label-functions', 'packaging-brief', 'barcode-proof', 'carton-trial', 'print-release'],
  'plush-reorder-consistency-checklist': ['reorder-reference', 'golden-sample', 'material-review', 'change-log', 'production-hold-points', 'batch-records'],
};
const publicationDates = {
  'ai-image-to-plush-sample': '2026-09-10',
  'plush-fabric-selection-guide': '2026-09-10',
  'plush-embroidery-applique-printing-guide': '2026-09-10',
  'custom-plush-production-timeline-guide': '2026-09-10',
  'custom-plush-artwork-checklist': '2026-09-09',
  'plush-sample-approval-checklist': '2026-09-09',
  'plush-toy-packaging-label-checklist': '2026-09-09',
  'plush-reorder-consistency-checklist': '2026-09-09',
};
check(quoteGuides.length === 2 && productionGuides.length === 8 && buyerGuides.length === 10, 'Expected two quote guides and eight production guides');
check(productionGuides.every(guide => workflowSections[guide.slug]), 'Unexpected production topic');
check(new Set(posts.map(post => post.slug)).size === posts.length, 'Duplicate blog slug');
for (const locale of ['en', 'zh', 'es', 'pt']) {
  const localizedGuides = buyerGuides.filter(guide => isPostIndexableLocale(guide, locale));
  check(new Set(localizedGuides.map(guide => getPostCopy(guide, locale).title)).size === localizedGuides.length, `Duplicate ${locale} guide title`);
  check(new Set(localizedGuides.map(guide => getPostCopy(guide, locale).content)).size === localizedGuides.length, `Duplicate ${locale} guide body`);
}
for (const guide of buyerGuides) {
  check(posts.includes(guide), `${guide.slug}: missing from blog registry`);
  const isQuote = quoteGuides.includes(guide);
  check(guide.date === (isQuote ? '2026-09-08' : publicationDates[guide.slug]), `${guide.slug}: publication date changed`);
  check(existsSync(new URL(`../public${guide.image}`, import.meta.url)), `${guide.slug}: missing image`);
  check(guide.relatedSlugs?.length > 0 && guide.relatedSlugs.length <= 2, `${guide.slug}: related links must fit the two-card layout`);
  check(guide.relatedSlugs.every(slug => posts.some(post => post.slug === slug && post.slug !== guide.slug)), `${guide.slug}: broken related guide`);
  for (const locale of getPostIndexableLocales(guide)) {
    const copy = getPostCopy(guide, locale);
    const content = copy.content;
    const headings = [...content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g)];
    check(headings.length >= 6, `${guide.slug}: missing planned buying questions`);
    check(new Set(headings.map(heading => heading[1])).size === headings.length, `${guide.slug}: duplicate section anchor`);
    check(Boolean(copy.takeaway), `${guide.slug}: missing ${locale} short answer`);
    if (isQuote) {
      for (const tier of COMPANY_FACTS.moqTiers) check(content.includes(tier.pcs.toLocaleString('en-US')), `${guide.slug}: missing shared MOQ value`);
      const lead = locale === 'zh' ? COMPANY_FACTS.productionLeadTimeZh : COMPANY_FACTS.productionLeadTime;
      check(content.includes(lead), `${guide.slug}: production timing drift`);
    } else {
      check(JSON.stringify(headings.map(heading => heading[1])) === JSON.stringify(workflowSections[guide.slug]), `${guide.slug}: missing workflow section or translation mismatch`);
      check(content.includes('<table>') && content.includes('scope="col"') && content.includes('scope="row"'), `${guide.slug}: missing accessible handoff checklist`);
      check(content.includes('<ol>') || content.includes('<ul>'), `${guide.slug}: missing actionable steps`);
      if (locale === 'es' || locale === 'pt') check(content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length >= 550, `${guide.slug}: ${locale} translation is too thin`);
      if (guide.slug === 'custom-plush-production-timeline-guide') {
        const timing = {
          en: [COMPANY_FACTS.sampleLeadTime, COMPANY_FACTS.productionLeadTime],
          zh: [COMPANY_FACTS.sampleLeadTimeZh, COMPANY_FACTS.productionLeadTimeZh],
          es: [COMPANY_FACTS.sampleLeadTimeEs, COMPANY_FACTS.productionLeadTimeEs],
          pt: [COMPANY_FACTS.sampleLeadTimePt, COMPANY_FACTS.productionLeadTimePt],
        }[locale];
        for (const value of timing) check(content.includes(value), `${guide.slug}: ${locale} timing drift`);
      }
    }
    for (const source of guide.sources ?? []) {
      check(['www.cpsc.gov', 'support.gs1.org', 'www.copyright.gov'].includes(new URL(source.url).hostname) && source.url.startsWith('https://'), `${guide.slug}: unexpected source`);
      check(content.includes(`href="${source.url}"`), `${guide.slug}: source must support visible article content`);
    }
    check(!/\b(?:100% guaranteed|guaranteed savings|ODM design is free)\b|设计免费|保证最低价/i.test(content), `${guide.slug}: unsupported guarantee`);
    check(!/<(?:script|iframe|input|form)\b/i.test(content), `${guide.slug}: interactive tool or script added`);
  }
}

if (!base) {
  console.log(`Buyer guide validation passed: ${checks} source checks. Pass a base URL for HTTP verification.`);
  process.exit(0);
}

const cache = new Map();
async function get(path) {
  if (cache.has(path)) return cache.get(path);
  const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(30000) });
  check(response.status === 200, `${path}: HTTP ${response.status}`);
  check(!/noindex/i.test(response.headers.get('x-robots-tag') ?? ''), `${path}: header blocks indexing`);
  const html = await response.text();
  cache.set(path, html);
  return html;
}
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const visible = (html) => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
const ld = (html) => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] ?? [value]; });
const sitemap = await get('/sitemap.xml');

for (const locale of routing.locales) {
  for (const guide of buyerGuides) {
    const path = `/${locale}/blog/${guide.slug}`;
    const html = await get(path);
    const indexable = isPostIndexableLocale(guide, locale);
    const canonical = `${SITE.url}/${indexable ? locale : 'en'}/blog/${guide.slug}`;
    check(html.includes(`rel="canonical" href="${canonical}"`), `${path}: wrong canonical`);
    check(/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html) !== indexable, `${path}: wrong index policy`);
    check(sitemap.includes(`<loc>${SITE.url}${path}</loc>`) === indexable, `${path}: sitemap policy mismatch`);
    if (!indexable) continue;
    const copy = getPostCopy(guide, locale);
    const text = visible(html);
    check((html.match(/<h1\b/g) ?? []).length === 1, `${path}: wrong H1 count`);
    check(text.includes(copy.takeaway), `${path}: short answer not in server HTML`);
    check(text.includes(visible(copy.content)), `${path}: complete article body not in server HTML`);
    for (const heading of copy.content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g)) {
      check(html.includes(`id="${heading[1]}"`) && html.includes(`href="#${heading[1]}"`), `${path}: missing heading or TOC link`);
      check(text.includes(heading[2]), `${path}: missing visible buying question`);
    }
    const nodes = ld(html);
    const article = nodes.filter(node => node['@type'] === 'Article');
    check(article.length === 1 && article[0].headline === copy.title, `${path}: article schema mismatch`);
    check(article[0].datePublished === guide.date && article[0].mainEntityOfPage['@id'] === `${SITE.url}${path}`, `${path}: article identity/date mismatch`);
    check(article[0].inLanguage === ({ zh: 'zh-Hans', en: 'en', es: 'es-419', pt: 'pt-BR' }[locale]), `${path}: article language mismatch`);
    const alternateTags = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/gi)].map(match => match[0].toLowerCase());
    for (const localizedLocale of getPostIndexableLocales(guide)) {
      const hreflang = ({ zh: 'zh-Hans', en: 'en', es: 'es-419', pt: 'pt-BR' }[localizedLocale]);
      check(alternateTags.some(tag => tag.includes(`hreflang="${hreflang.toLowerCase()}"`) && tag.includes(`href="${SITE.url}/${localizedLocale}/blog/${guide.slug}"`)), `${path}: missing ${hreflang} alternate`);
    }
    const breadcrumb = nodes.filter(node => node['@type'] === 'BreadcrumbList');
    check(breadcrumb.length === 1 && breadcrumb[0].itemListElement.at(-1).item === `${SITE.url}${path}`, `${path}: breadcrumb mismatch`);
    check(article[0].author['@type'] === 'Organization', `${path}: do not invent an individual expert`);
    for (const source of guide.sources ?? []) {
      check(article[0].citation?.includes(source.url), `${path}: source missing from article schema`);
      check(html.includes(`href="${source.url}"`) && text.includes(source.title), `${path}: source not visible to readers`);
    }
    check(html.includes('data-article-rfq'), `${path}: missing buying next step`);
    for (const suffix of ['/rfq-template', guide.servicePath, '/about#company-profile', ...guide.relatedSlugs.map(slug => `/blog/${slug}`)]) {
      check(html.includes(`href="/${locale}${suffix}"`), `${path}: missing next-step link ${suffix}`);
    }
    check(!/<input\b/.test(html), `${path}: no calculator should be introduced`);
  }
}

for (const locale of ['en', 'zh']) {
  for (const suffix of ['', '/oem-plush-manufacturer', '/rfq-template', '/blog', ...posts.filter(post => !buyerGuides.includes(post)).map(post => `/blog/${post.slug}`)]) {
    const path = `/${locale}${suffix}`;
    const html = await get(path);
    const expectedGuides = suffix.startsWith('/blog/') ? quoteGuides : buyerGuides;
    for (const guide of expectedGuides) check(html.includes(`href="/${locale}/blog/${guide.slug}"`), `${path}: guide not discoverable`);
    if (suffix.startsWith('/blog/')) check(html.includes('data-article-rfq'), `${path}: missing article RFQ bridge`);
  }
}
for (const locale of ['es', 'pt']) {
  for (const suffix of ['', '/oem-plush-manufacturer', '/rfq-template', '/blog']) {
    const path = `/${locale}${suffix}`;
    const html = await get(path);
    for (const guide of productionGuides) check(html.includes(`href="/${locale}/blog/${guide.slug}"`), `${path}: localized guide not discoverable`);
  }
}
console.log(`Buyer guide validation passed: ${checks} checks, ${cache.size} HTTP probes. Target: ${base}. This verifies publication, not rankings, search demand or traffic growth.`);
