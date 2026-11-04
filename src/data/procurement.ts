import type { CaseStudy } from '@/data/cases';

type Bilingual = { en: string; zh: string };

export interface ProcurementService {
  path: string;
  title: Bilingual;
  summary: Bilingual;
  brief: Bilingual[];
  review: Bilingual;
  caseSlugs: CaseStudy['slug'][];
}

// One mapping keeps homepage, service and case-study links reciprocal.
export const procurementServices = [
  {
    path: '/oem-plush-manufacturer',
    title: { en: 'Custom Plush OEM Manufacturing', zh: '毛绒玩具 OEM 定制生产' },
    summary: {
      en: 'For buyers developing a plush product or range. Compare sampling, materials, production and the requirements for your destination market.',
      zh: '面向开发单款或系列毛绒产品的采购商，统筹打样、材料、量产及目标市场要求。',
    },
    brief: [
      { en: 'Reference artwork, finished size and quantity for each design, not only a collection total.', zh: '参考设计、成品尺寸及每款数量，不仅是整个系列的总量。' },
      { en: 'Intended age group, sales country, packaging and any retailer requirements.', zh: '适用年龄、销售国家、包装及零售渠道要求。' },
      { en: 'Required arrival date and delivery destination so production and freight can be planned separately.', zh: '要求到货日期与交货地点，分别规划生产和运输时间。' },
    ],
    review: {
      en: 'Before approving bulk production, confirm the signed sample, material specification, packaging artwork, inspection criteria and project-specific test scope.',
      zh: '量产批准前确认签字样、材料规格、包装稿、检验标准及该项目的适用测试范围。',
    },
    caseSlugs: ['global-retail-seasonal-program', 'startup-brand-first-plush-line'],
  },
  {
    path: '/mascot-custom',
    title: { en: 'Corporate Mascot Plush', zh: '企业吉祥物毛绒定制' },
    summary: {
      en: 'For brand characters and merchandise. Define the expression, proportions and costume details that must survive the move from artwork to a sewn sample.',
      zh: '面向品牌角色与周边，明确从平面稿到实物样品必须保留的表情、比例和服装细节。',
    },
    brief: [
      { en: 'Front, side and back artwork where available, brand colors and confirmation that you can use the character.', zh: '尽可能提供正面、侧面和背面图、品牌色，并确认角色使用权限。' },
      { en: 'Mark essential facial features, pose and accessories; identify details that may be simplified for sewing or embroidery.', zh: '标注必须保留的五官、姿势及配饰，并区分可为缝制或刺绣简化的细节。' },
      { en: 'Finished size and quantity per version, intended users, packaging and launch date.', zh: '每个版本的成品尺寸和数量、使用人群、包装及上市日期。' },
    ],
    review: {
      en: 'Review the physical sample from several angles. Check expression, symmetry, embroidered details and accessory attachment before freezing the production specification.',
      zh: '从多个角度检查实物样品，核对表情、对称性、刺绣细节和配饰连接方式，再冻结量产规格。',
    },
    caseSlugs: ['experience-retail-custom-plush', 'promotional-corporate-gifts'],
  },
  {
    path: '/gift-plush-custom',
    title: { en: 'Promotional & Gift Plush', zh: '活动与礼品毛绒定制' },
    summary: {
      en: 'For campaigns, corporate gifts and retail promotions. Balance unit specifications, packaging and an event deadline before selecting a production plan.',
      zh: '面向营销活动、企业礼品及零售促销，在确定生产方案前平衡单品规格、包装和活动期限。',
    },
    brief: [
      { en: 'Event date, receiving country and final delivery location; an event date is not a factory ship date.', zh: '活动日期、收货国家及最终交货地点；活动日期不等于工厂出货日期。' },
      { en: 'Quantity per design and target budget, stating whether packaging, testing and freight are included.', zh: '每款数量和目标预算，注明是否包含包装、测试与运费。' },
      { en: 'Logo artwork, gift-box or poly-bag preference, inserts and carton-pack requirements.', zh: '品牌图稿、礼盒或袋装偏好、随附卡片及装箱要求。' },
    ],
    review: {
      en: 'Approve the plush and packaging together. Confirm artwork, pack-out, carton dimensions and the transport schedule before committing to an event arrival date.',
      zh: '将毛绒样品与包装一起审批，确认图稿、装袋装盒方式、外箱尺寸及运输计划后，再确定活动到货安排。',
    },
    caseSlugs: ['promotional-corporate-gifts', 'global-retail-seasonal-program'],
  },
  {
    path: '/stuffed-animal-oem',
    title: { en: 'Private Label Stuffed Animals', zh: '毛绒动物玩具私贴牌生产' },
    summary: {
      en: 'For brands building a repeat-order product line. Plan your labels, packaging and approved specifications alongside the first production sample.',
      zh: '面向计划持续补货的品牌，在首样阶段同步规划品牌标签、包装和量产批准规格。',
    },
    brief: [
      { en: 'Animal or character references, finished sizes and quantity per design or colorway.', zh: '动物或角色参考、成品尺寸及每款或配色的采购数量。' },
      { en: 'Brand-label artwork, barcode and packaging requirements; confirm any required manufacturer or traceability information.', zh: '品牌标签稿、条码及包装要求，同时确认制造商或追溯信息的标注要求。' },
      { en: 'First-order timing and any reorder forecast, noting which materials and features need to stay consistent.', zh: '首单时间及补货预测，明确需要保持一致的材料和外观特征。' },
    ],
    review: {
      en: 'Keep an approved sample and written specifications for fabric, color, filling, labels and packaging. Review substitutions and any changed testing requirements before a reorder.',
      zh: '保留批准样以及面料、颜色、填充、标签和包装的书面规格，补单前确认材料替代与测试要求变化。',
    },
    caseSlugs: ['lifestyle-retail-global-supply', 'experience-retail-custom-plush'],
  },
] as const satisfies readonly ProcurementService[];

export type ProcurementPath = (typeof procurementServices)[number]['path'];

export function getProcurementService(path: ProcurementPath) {
  return procurementServices.find((service) => service.path === path)!;
}
