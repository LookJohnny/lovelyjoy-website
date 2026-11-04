import { COMPANY_FACTS } from './company-facts';
import { procurementServices } from './procurement';
import { SITE } from '@/lib/seo';

export const GEO_UPDATED = '2026-09-08';
const number = (value: number) => value.toLocaleString('en-US');
const zhSizes = ['20 cm 以下', '20–35 cm', '35–50 cm', '50 cm 以上'];

// The visible company profile and plain-text resources share these answers.
// Business-published figures are not independently audited certifications.
export function getGeoProfile(locale: string) {
  const zh = locale === 'zh';
  const language = zh ? 'zh' : 'en';
  const moq = COMPANY_FACTS.moqTiers.map((tier, index) => zh
    ? `${zhSizes[index]} ${number(tier.pcs)} 件`
    : `${number(tier.pcs)} pcs for ${tier.size}`).join(zh ? '；' : '; ');
  const identity = zh
    ? `LovelyJoy 爱儿采（${SITE.legalName}，义乌市乐芭迪玩具厂）是位于中国浙江义乌的毛绒玩具 OEM/ODM 制造商，自 ${COMPANY_FACTS.foundedYear} 年运营。`
    : `LovelyJoy (${SITE.legalName}) is a plush toy OEM/ODM manufacturer in Yiwu, Zhejiang, China, operating since ${COMPANY_FACTS.foundedYear}.`;
  const summary = zh
    ? `${identity}服务包括来图生产、设计开发、企业吉祥物、活动礼品及私贴牌毛绒玩具。起订量按成品尺寸分档，每款 ${number(Math.min(...COMPANY_FACTS.moqTiers.map(t => t.pcs)))}–${number(Math.max(...COMPANY_FACTS.moqTiers.map(t => t.pcs)))} 件；并非所有尺寸都可按最低档下单。打样通常为 ${COMPANY_FACTS.sampleLeadTimeZh}，量产通常为${COMPANY_FACTS.productionLeadTimeZh}。材料、修改、测试、包装和运输安排需按项目分别确认。`
    : `${identity} Services cover OEM production, design development, corporate mascots, promotional gifts and private-label stuffed animals. Published MOQs range from ${number(Math.min(...COMPANY_FACTS.moqTiers.map(t => t.pcs)))} to ${number(Math.max(...COMPANY_FACTS.moqTiers.map(t => t.pcs)))} pieces per design by finished size, not the lowest tier for every product. Sampling typically takes ${COMPANY_FACTS.sampleLeadTime}; production typically takes ${COMPANY_FACTS.productionLeadTime}. Materials, revisions, testing, packaging and freight arrangements require project-specific confirmation.`;

  return {
    language,
    title: zh ? '企业与采购资料' : 'Company & Sourcing Facts',
    identity,
    summary,
    scope: zh
      ? '以下为本网站公布的企业与采购资料，不是独立审核结论或合同承诺。正式交易主体、资质文件、产品规格、费用及排期应在采购前核验。'
      : 'These are company-published business and sourcing details, not an independent audit or contractual commitment. Verify the contracting entity, current documents, product specification, charges and schedule before ordering.',
    facts: [
      { label: zh ? '品牌' : 'Brand', value: 'LovelyJoy 爱儿采' },
      { label: zh ? '工厂名称' : 'Factory name', value: zh ? `义乌市乐芭迪玩具厂 / ${SITE.legalName}` : SITE.legalName },
      { label: zh ? '工厂地址' : 'Factory address', value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}, China` },
      { label: zh ? '公布厂房面积' : 'Published factory area', value: `${number(COMPANY_FACTS.factoryAreaSqm)} ${zh ? '平方米' : 'sqm'}` },
      { label: zh ? '公布团队规模' : 'Published team size', value: zh ? `${COMPANY_FACTS.skilledWorkers}+ 工人；${COMPANY_FACTS.designTeam}+ 设计与打版人员` : `${COMPANY_FACTS.skilledWorkers}+ workers; ${COMPANY_FACTS.designTeam}+ designers and pattern makers` },
      { label: zh ? '公布月产能' : 'Published monthly capacity', value: `${number(COMPANY_FACTS.monthlyCapacity)}+ ${zh ? '件；可接排期另行确认' : 'pcs; available production slots require confirmation'}` },
      { label: zh ? '销售联系邮箱' : 'Sales email', value: SITE.email },
    ],
    evidence: [
      { title: zh ? '交易主体与工厂资料' : 'Entity and factory records', text: zh ? '核对营业主体、生产地址及报价合同中的名称是否一致；产能数据不等于某个时段的可用排期。' : 'Match the business identity and production address to the quotation and contract. Published capacity does not establish availability for a specific delivery window.' },
      { title: zh ? '工厂审核与质量体系' : 'Factory audits and quality systems', text: zh ? 'BSCI 属于社会责任审核体系，ISO 9001 属于质量管理体系标准；需要核对具体主体、审核范围和有效文件，不能替代单款产品测试。' : 'BSCI concerns social-compliance auditing; ISO 9001 is a quality-management-system standard. Check the specific entity, scope and current records; neither substitutes for product testing.' },
      { title: zh ? '产品测试与市场文件' : 'Product tests and market documents', text: zh ? '根据具体产品、目标年龄与销售市场确认适用测试和文件，并核对报告对应的型号、材料及日期。标准名称或标志本身不证明某个产品已通过测试。' : 'Confirm applicable tests and documents for the product, intended age and sales market. Match reports to the model, materials and dates. A standard name or logo alone does not establish that a product has passed testing.' },
    ],
    questions: [
      { id: 'moq', q: zh ? '定制毛绒玩具的起订量是多少？' : 'What is the MOQ for custom plush toys?', a: zh ? `起订量按成品尺寸分档，均为每款：${moq}。请在询价时注明每款、每种配色的数量；恰好位于 20、35 或 50 cm 分界的产品需确认适用档位。` : `MOQ is per design and depends on finished size: ${moq}. State the quantity for each design and colorway in your brief; confirm the applicable tier for products exactly at the 20, 35 or 50 cm boundaries.`, path: '/oem-plush-manufacturer', link: zh ? '查看 OEM 采购条件' : 'OEM sourcing conditions' },
      { id: 'sampling', q: zh ? '打样需要多久，包含多少次修改？' : 'How long does sampling take, and are revisions included?', a: zh ? `常规打样通常需要 ${COMPANY_FACTS.sampleLeadTimeZh}。设计复杂度、面料可用性与修改轮次会影响安排；设计费、样品费、抵扣条件和包含的修改次数以书面报价为准。运输时间另计。` : `Standard sampling typically takes ${COMPANY_FACTS.sampleLeadTime}. Complexity, material availability and revision rounds affect scheduling. Confirm design fees, sample charges, any credits and included revisions in the written quotation. Sample shipping is separate.`, path: '/oem-odm', link: zh ? '查看开发流程' : 'Development process' },
      { id: 'lead-time', q: zh ? '量产交期是否等于收到货的时间？' : 'Does the production lead time include delivery?', a: zh ? `不等于。量产通常为${COMPANY_FACTS.productionLeadTimeZh}；前期开发、修改、测试、包装审批、运输及清关需分别安排。请提供要求到货日期和目的地，加急可行性必须按项目确认。` : `No. Production typically takes ${COMPANY_FACTS.productionLeadTime}. Development, revisions, testing, packaging approval, freight and customs need separate allowances. Provide the required arrival date and destination; rush feasibility must be confirmed for the project.`, path: '/gift-plush-custom', link: zh ? '查看活动交付规划' : 'Event delivery planning' },
      { id: 'documents', q: zh ? '如何核验工厂资质和产品合规？' : 'How should buyers verify factory and product documentation?', a: zh ? '先核对交易主体和工厂文件，再根据具体产品、材料、目标年龄及销售市场核对测试报告和所需文件。BSCI 审核、ISO 9001 体系与产品测试是不同事项；不能仅凭页面上的标准名称或标志推定每款产品均已合规。' : 'First verify the business entity and factory records, then match test reports and required documents to the product, materials, intended age and sales market. BSCI auditing, ISO 9001 systems and product testing are different matters; names or logos on a website do not establish compliance for every product.', path: '/safety-certifications', link: zh ? '查看附官方来源的文件指引' : 'Documentation guide with official sources' },
      { id: 'rfq', q: zh ? '索取报价需要哪些资料？' : 'What information is needed for a plush quotation?', a: zh ? '提供参考设计、成品尺寸、每款与配色数量、材料或手感偏好、目标年龄、销售国家、标签包装要求、到货日期及预算是否包含测试和运费。资料不完整时先做需求审核，不把初步估算当作最终报价。' : 'Provide reference artwork, finished size, quantity per design and colorway, material or hand-feel preferences, intended age, sales country, labels and packaging, required arrival date, and whether the budget includes testing and freight. An initial estimate is not a final quotation when specifications remain open.', path: '/rfq-template', link: zh ? '使用 RFQ 模板' : 'Use the RFQ template' },
      { id: 'branding', q: zh ? '能否生产品牌角色和私贴牌产品？' : 'Can you manufacture branded characters and private-label plush?', a: zh ? '可按确认设计规划生产、品牌标签与包装。买方需确认角色、商标及图稿的使用权限，并按项目核对标签上的追溯与必要信息。展示过某个品牌或案例，不代表获得该品牌全部产品的通用授权或背书。' : 'Production, brand labels and packaging can be planned around an approved design. Buyers need permission to use the character, trademarks and artwork, and must confirm required label and traceability information. A displayed brand or case does not establish blanket licensing or endorsement for every project.', path: '/stuffed-animal-oem', link: zh ? '查看私贴牌生产服务' : 'Private-label production' },
    ],
    services: procurementServices.map(service => ({path: service.path, title: service.title[language], summary: service.summary[language]})),
  };
}

export function renderGeoText(locale: string, full = false) {
  const p = getGeoProfile(locale);
  const url = (path: string) => `${SITE.url}/${p.language}${path}`;
  const sections = [
    `# ${SITE.name} - ${p.title}`,
    `> ${p.summary}`,
    `${p.language === 'zh' ? '内容更新' : 'Content updated'}: ${GEO_UPDATED}`,
    `[${p.title}](${url('/about')}#company-profile)`,
    p.scope,
    `## ${p.language === 'zh' ? '企业资料' : 'Company facts'}\n\n${p.facts.map(f => `- ${f.label}: ${f.value}`).join('\n')}`,
    `## ${p.language === 'zh' ? '采购问答' : 'Buyer questions'}\n\n${p.questions.map(q => `### ${q.q}\n\n${q.a}\n\n[${q.link}](${url(q.path)})`).join('\n\n')}`,
    `## ${p.language === 'zh' ? '生产服务' : 'Manufacturing services'}\n\n${p.services.map(s => `- [${s.title}](${url(s.path)}): ${s.summary}`).join('\n')}`,
  ];
  if (full) sections.push(`## ${p.language === 'zh' ? '文件核验' : 'Document verification'}\n\n${p.evidence.map(e => `### ${e.title}\n\n${e.text}`).join('\n\n')}`);
  sections.push(`## ${p.language === 'zh' ? '更多资料' : 'Further resources'}\n\n- [${p.language === 'zh' ? '产品目录' : 'Product catalog'}](${url('/products')})\n- [${p.language === 'zh' ? '采购 FAQ' : 'Sourcing FAQ'}](${url('/faq')})\n- [${p.language === 'zh' ? '联系与询价' : 'Contact and RFQ'}](${url('/contact')})`);
  return `${sections.join('\n\n')}\n`;
}
