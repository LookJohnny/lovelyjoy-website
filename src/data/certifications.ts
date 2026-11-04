// ─── Certification data ─────────────────────────────────────
//
// Cert NAMES, ISSUERS, SCOPE and MARKET relevance are public, factual
// descriptions of each standard — safe to publish. The per-certificate
// NUMBER, VALIDITY window, downloadable PDF and online verification URL are
// company-specific and must be supplied by the business. They are left null
// with TODO(business) markers and the UI hides any field that is null, so we
// never render an invented certificate number or a dead PDF link.

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  scopeEn: string;
  scopeZh: string;
  marketEn: string;
  marketZh: string;
  guidanceUrl?: string; // General official guidance, never a company verification link.
  // TODO(business): fill the four fields below from the real certificates.
  certificateNumber: string | null;
  validUntil: string | null; // ISO date, e.g. "2027-03-31"
  pdfUrl: string | null; // place the file in /public and reference it here
  verifyUrl: string | null; // official issuer verification page, if any
}

export const certifications: Certification[] = [
  {
    id: "bsci",
    name: "BSCI",
    issuer: "amfori (Business Social Compliance Initiative)",
    scopeEn: "Social compliance & ethical labor audit of the manufacturing facility.",
    scopeZh: "工厂社会责任与劳工合规第三方审核。",
    marketEn: "Confirm whether the buyer requires a social audit and its scope.",
    marketZh: "确认采购方是否要求社会责任审核及其具体范围。",
    guidanceUrl: "https://support.amfori.org/en/support/solutions/articles/24000079551-how-to-request-an-audit-as-a-producer",
    certificateNumber: null, // TODO(business): amfori BSCI ID / DBID
    validUntil: null, // TODO(business): audit validity end date
    pdfUrl: null, // TODO(business): /certs/bsci-report.pdf
    verifyUrl: null, // TODO(business): amfori platform link if shareable
  },
  {
    id: "iso-9001",
    name: "ISO 9001",
    issuer: "ISO standard; certification is performed by external bodies",
    scopeEn: "Quality management system requirements; verify the certified entity and activities from actual records.",
    scopeZh: "质量管理体系要求；已认证主体与活动范围需从具体文件核验。",
    marketEn: "A quality-system record, not a product test or automatic market-entry approval.",
    marketZh: "属于质量体系记录，不是产品测试或自动市场准入批准。",
    guidanceUrl: "https://www.iso.org/certification.html",
    certificateNumber: null, // TODO(business): ISO 9001 certificate number
    validUntil: null,
    pdfUrl: null,
    verifyUrl: null,
  },
  {
    id: "astm-f963",
    name: "ASTM F963",
    issuer: "ASTM International standard / applicable CPSC requirements",
    scopeEn: "US toy safety: mechanical, flammability and chemical testing.",
    scopeZh: "美国玩具安全标准：机械、可燃性与化学测试。",
    marketEn: "For US toy sourcing, confirm applicable requirements, tests and certification responsibilities by product and age.",
    marketZh: "美国玩具采购需按产品及年龄确认适用要求、测试与认证责任。",
    guidanceUrl: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Toy-Safety",
    certificateNumber: null, // TODO(business): test report number(s) / CPC
    validUntil: null,
    pdfUrl: null,
    verifyUrl: null,
  },
  {
    id: "en-71",
    name: "EN 71",
    issuer: "European toy-safety standard series",
    scopeEn: "EU toy safety: mechanical, flammability and element-migration parts.",
    scopeZh: "欧盟玩具安全：机械、可燃性与元素迁移等部分。",
    marketEn: "Review applicable parts and versions alongside other EU product requirements; an EN 71 report alone is not the whole conformity process.",
    marketZh: "需结合其他欧盟产品要求核对适用部分及版本；EN 71 报告不是全部符合性流程。",
    certificateNumber: null,
    validUntil: null,
    pdfUrl: null,
    verifyUrl: null,
  },
  {
    id: "ce",
    name: "CE",
    issuer: "EU conformity marking",
    scopeEn: "Manufacturer conformity assessment, technical documentation, declaration and marking; not approval by an EU authority.",
    scopeZh: "涉及制造商的符合性评估、技术文件、声明与标志，不代表欧盟机构批准。",
    marketEn: "Required to place toys on the EU market.",
    marketZh: "玩具进入欧盟市场的必要条件。",
    guidanceUrl: "https://single-market-economy.ec.europa.eu/single-market/goods/ce-marking_en",
    certificateNumber: null,
    validUntil: null,
    pdfUrl: null,
    verifyUrl: null,
  },
  {
    id: "gb-6675",
    name: "GB 6675",
    issuer: "China National Toy Safety Standard",
    scopeEn: "China toy safety: general, mechanical, flammability, element migration.",
    scopeZh: "中国玩具安全：基本、机械、可燃性、元素迁移。",
    marketEn: "Mandatory standard for toys in the Chinese domestic market.",
    marketZh: "中国国内市场玩具强制性标准。",
    certificateNumber: null,
    validUntil: null,
    pdfUrl: null,
    verifyUrl: null,
  },
];
