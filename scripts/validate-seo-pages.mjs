#!/usr/bin/env node

import assert from "node:assert/strict";

// Read server HTML, not React source or client hydration payloads.
const base = process.argv.find((arg) => /^https?:\/\//.test(arg)) ?? "http://127.0.0.1:3002";
const canonicalBase = "https://lovelyjoy.cn";
const routes = ["/oem-plush-manufacturer", "/mascot-custom", "/gift-plush-custom", "/stuffed-animal-oem"];
const alias = "/custom-plush-manufacturer";
const localizedGuideSlugs = new Set([
  "ai-image-to-plush-sample",
  "plush-fabric-selection-guide",
  "plush-embroidery-applique-printing-guide",
  "custom-plush-production-timeline-guide",
  "custom-plush-artwork-checklist",
  "plush-sample-approval-checklist",
  "plush-toy-packaging-label-checklist",
  "plush-reorder-consistency-checklist",
]);
const caseLinks = new Map();
const cache = new Map();
let checks = 0;

function check(condition, message) {
  assert.ok(condition, message);
  checks += 1;
}

function decode(value) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (match, key) => {
    if (key.startsWith("#")) return String.fromCodePoint(Number.parseInt(key.slice(key[1].toLowerCase() === "x" ? 2 : 1), key[1].toLowerCase() === "x" ? 16 : 10));
    return entities[key.toLowerCase()] ?? match;
  });
}

function textOnly(html) {
  return decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<!--[^]*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((match) => [match[1].toLowerCase(), decode(match[2] ?? match[3])]));
}

function nodes(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map(([value]) => attributes(value));
}

function main(html) {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  check(Boolean(match), "Page must contain a server-rendered main element");
  return match[1];
}

function schemas(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter((match) => attributes(match[1]).type === "application/ld+json")
    .flatMap((match) => {
      const value = JSON.parse(match[2]);
      return value["@graph"] ?? (Array.isArray(value) ? value : [value]);
    });
}

async function fetchPage(path) {
  if (cache.has(path)) return cache.get(path);
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(30000) });
  check(response.status === 200, `${path}: expected HTTP 200, got ${response.status}`);
  check(!/noindex/i.test(response.headers.get("x-robots-tag") ?? ""), `${path}: unexpected X-Robots-Tag noindex`);
  const html = await response.text();
  cache.set(path, html);
  return html;
}

function checkMetadata(html, path, expectedCanonical = path, indexable = true) {
  const links = nodes(html, "link");
  const canonicals = links.filter((link) => link.rel === "canonical");
  check(canonicals.length === 1 && canonicals[0].href === canonicalBase + expectedCanonical, `${path}: wrong or duplicate canonical`);
  const robots = nodes(html, "meta").filter((meta) => /^(robots|googlebot)$/.test(meta.name ?? "")).map((meta) => meta.content).join(",");
  check(indexable ? !/noindex/i.test(robots) : /noindex/i.test(robots), `${path}: incorrect indexing policy`);
  check((html.match(/<h1\b/gi) ?? []).length === 1, `${path}: expected one H1`);
  const slug = expectedCanonical.match(/\/blog\/([^/]+)$/)?.[1];
  const locales = slug && localizedGuideSlugs.has(slug)
    ? [["en", "en"], ["zh", "zh-Hans"], ["es", "es-419"], ["pt", "pt-BR"]]
    : [["en", "en"], ["zh", "zh-Hans"]];
  const suffix = expectedCanonical.replace(/^\/[^/]+/, "");
  for (const [locale, lang] of locales) {
    const expected = `${canonicalBase}/${locale}${suffix}`;
    check(links.some((link) => link.rel === "alternate" && link.hreflang === lang && link.href === expected), `${path}: missing ${lang} alternate`);
  }
  check(links.some((link) => link.rel === "alternate" && link.hreflang === "x-default" && link.href === `${canonicalBase}/en${suffix}`), `${path}: missing x-default alternate`);
  schemas(html);
}

const sitemap = await fetchPage("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decode(match[1]));
check(urls.length > 0 && new Set(urls).size === urls.length, "Sitemap must contain unique URLs");
check(!sitemap.includes(alias), "Canonical alias must not appear in sitemap or alternates");
check(urls.every((url) => {
  const parsed = new URL(url);
  if (parsed.origin !== canonicalBase) return false;
  if (/^\/(en|zh)(\/|$)/.test(parsed.pathname)) return true;
  const match = parsed.pathname.match(/^\/(es|pt)\/blog\/([^/]+)$/);
  return Boolean(match && localizedGuideSlugs.has(match[2]));
}), "Sitemap must contain only EN/ZH pages plus genuinely localized ES/PT guides");

for (const locale of ["en", "zh"]) {
  const homePath = `/${locale}`;
  const home = await fetchPage(homePath);
  checkMetadata(home, homePath);
  const homeLinks = nodes(main(home), "a").map((link) => link.href);
  for (const route of routes) {
    const path = `/${locale}${route}`;
    check(homeLinks.includes(path), `Homepage main content must link to ${path}`);
    check(urls.includes(canonicalBase + path), `${path}: missing from sitemap`);
    const html = await fetchPage(path);
    checkMetadata(html, path);
    const content = main(html);
    const links = nodes(content, "a").map((link) => link.href);
    check(links.includes(`/${locale}/rfq-template`) && links.includes(`/${locale}/contact`), `${path}: missing RFQ or contact conversion path`);
    check(!nodes(html, "a").some((link) => link.href?.includes(alias)), `${path}: internal navigation still promotes canonical alias`);
    for (const related of routes.filter((item) => item !== route)) check(links.includes(`/${locale}${related}`), `${path}: missing related service ${related}`);
    const relatedCases = [...new Set(links.filter((href) => href?.startsWith(`/${locale}/cases/`)))];
    check(relatedCases.length >= 2, `${path}: expected at least two contextual case links`);
    for (const casePath of relatedCases) caseLinks.set(casePath, [...(caseLinks.get(casePath) ?? []), path]);
    const data = schemas(html);
    const faq = data.filter((node) => node["@type"] === "FAQPage");
    check(faq.length === 1 && faq[0].mainEntity.length >= 6, `${path}: missing or duplicate FAQPage`);
    const visible = textOnly(content);
    for (const question of faq[0].mainEntity) {
      check(visible.includes(textOnly(question.name)), `${path}: FAQ question not visible: ${question.name}`);
      check(visible.includes(textOnly(question.acceptedAnswer.text)), `${path}: FAQ answer not visible: ${question.name}`);
    }
    const breadcrumb = data.filter((node) => node["@type"] === "BreadcrumbList");
    check(breadcrumb.length === 1 && breadcrumb[0].itemListElement.at(-1).item === canonicalBase + path, `${path}: incorrect breadcrumb terminal URL`);
    if (route === "/gift-plush-custom") check(!/500[–-]2,000|500\s*[–-]\s*2000/.test(visible), `${path}: obsolete sub-MOQ pricing`);
  }
  const aliasPath = `/${locale}${alias}`;
  checkMetadata(await fetchPage(aliasPath), aliasPath, `/${locale}/oem-plush-manufacturer`);
}

for (const [path, services] of caseLinks) {
  const html = await fetchPage(path);
  checkMetadata(html, path);
  const links = nodes(main(html), "a").map((link) => link.href);
  for (const service of services) check(links.includes(service), `${path}: missing reciprocal link to ${service}`);
}

checkMetadata(await fetchPage("/ja/oem-plush-manufacturer"), "/ja/oem-plush-manufacturer", "/en/oem-plush-manufacturer", false);

if (process.argv.includes("--all-sitemap")) {
  for (const url of urls) {
    const path = new URL(url).pathname;
    checkMetadata(await fetchPage(path), path);
  }
}

console.log(`SEO HTML validation passed: ${checks} checks, ${cache.size} fetched URLs, ${urls.length} sitemap entries. Target: ${base}`);
