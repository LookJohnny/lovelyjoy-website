import { COMPANY_FACTS } from './company-facts';
import { getGeoProfile } from './geo-profile';

// Reuse published buying conditions; project-specific terms need written approval.
export function getManufacturingAnswers(locale: string) {
  const zh = locale === 'zh';
  const profile = getGeoProfile(locale);
  const answer = (id: string) => {
    const question = profile.questions.find(question => question.id === id);
    if (!question) throw new Error(`Missing sourcing answer: ${id}`);
    return question.a;
  };
  const development = zh
    ? `可以从草图、参考图、Logo 或文字需求开始可生产性评估。公布的团队规模为 ${COMPANY_FACTS.designTeam}+ 设计与打版人员；具体设计交付物、修改轮次、样品费用、抵扣条件和排期在书面报价中确认，达到 MOQ 不自动意味着设计免费。`
    : `Start feasibility review with sketches, references, a logo or a written brief. The published team includes ${COMPANY_FACTS.designTeam}+ designers and pattern makers. Confirm design deliverables, revision rounds, sample charges, any credits and scheduling in the written quotation; meeting MOQ does not automatically make design work free.`;
  const logistics = zh
    ? '请提供目的地、到货日期和拟采用的交货条款，逐项确认运费、出口文件、清关安排、税费与各方责任。生产结束日期不是到货日期；不同目的地的服务范围需要重新确认。'
    : 'Provide the destination, required arrival date and proposed trade term. Confirm freight charges, export documents, customs arrangements, duties and each party\'s responsibilities. Production completion is not the arrival date; service scope must be confirmed for each destination.';
  const quality = zh
    ? '质检计划覆盖来料、裁片、制程、成品与出货前检查。下单时确认每阶段的检验项目、抽检或全检范围、验收限度、记录格式和放行责任；工厂质检不能替代具体产品适用的实验室测试。'
    : 'Plan quality checks for incoming materials, cutting, in-process work, finished goods and pre-shipment review. Agree on inspection items, sampling or full-check scope, acceptance criteria, record format and release responsibilities before ordering. Factory QC does not replace applicable laboratory testing.';
  return { moq: answer('moq'), sampling: answer('sampling'), delivery: answer('lead-time').replace(/^(?:No\. |不等于。)/, ''), documents: answer('documents'), branding: answer('branding'), development, logistics, quality };
}

export function getOemFaqs(locale: string) {
  const zh = locale === 'zh';
  const a = getManufacturingAnswers(locale);
  return [
    { q: zh ? '定制毛绒玩具的最小起订量（MOQ）是多少？' : 'What is your MOQ for custom plush toys?', a: a.moq },
    { q: zh ? '打样需要多久？' : 'How long does sampling take?', a: a.sampling },
    { q: zh ? '可以根据图纸或参考图生产吗？' : 'Can you produce plush toys based on drawings or reference images?', a: a.development },
    { q: zh ? '支持贴牌（Private Label）包装吗？' : 'Do you support private label packaging?', a: a.branding },
    { q: zh ? '采购前如何核验合规文件？' : 'How should compliance documents be verified before ordering?', a: a.documents },
    { q: zh ? '国际发货需要确认什么？' : 'What needs confirming for international shipping?', a: a.logistics },
    { q: zh ? '如何控制产品质量？' : 'How do you control product quality?', a: a.quality },
  ];
}

export function getDevelopmentFaqs(locale: string) {
  const zh = locale === 'zh';
  const a = getManufacturingAnswers(locale);
  return [
    { q: zh ? 'OEM 和 ODM 有什么区别？' : "What's the difference between OEM and ODM?", a: zh ? '主要区别是设计开发的分工：OEM 通常由买方提供设计与规格，工厂开展工程评估、打样和生产；ODM 则从需求或概念开始，由双方约定工厂参与的设计开发工作。模式名称不能决定知识产权归属，设计权利、可复用部件、独家范围及许可需要另行书面约定。' : 'The main distinction is responsibility for design development: in OEM, the buyer typically provides the design and specification, while the factory reviews feasibility, samples and manufactures. ODM starts from a brief or concept with an agreed factory design-development role. The label does not determine IP ownership; agree separately on design rights, reusable components, exclusivity and licensing.' },
    { q: zh ? '我没有设计稿能做 ODM 吗？' : 'Can I do ODM without a design file?', a: a.development },
    { q: zh ? 'OEM/ODM 项目的 MOQ 是多少？' : "What's the MOQ for OEM/ODM?", a: a.moq },
    { q: zh ? '打样和量产需要预留多久？' : 'What are the sample and production lead times?', a: `${a.sampling} ${a.delivery}` },
    { q: zh ? '采购前需要核验哪些工厂与产品文件？' : 'Which factory and product documents should buyers verify?', a: a.documents },
    { q: zh ? '如何比较工厂与贸易服务商？' : 'How should buyers compare a factory and a trading service?', a: zh ? '比较实际交易主体、生产地址、外协范围、打样与生产责任、检验记录、报价包含项和交期安排，而不是仅凭工厂或贸易商的名称判断优劣。可在签约前商定看厂方式、文件核验和生产进度沟通频率。' : 'Compare the actual contracting entity, production location, subcontracting scope, sampling and production responsibilities, inspection records, quotation inclusions and schedule. A factory or trader label alone does not establish quality or speed. Agree on site-review arrangements, document checks and progress reporting before contracting.' },
    { q: zh ? 'NDA、设计归属与独家权利如何确认？' : 'How should NDA, design ownership and exclusivity be agreed?', a: zh ? '在分享敏感设计前，先确认保密协议是否已签署及其覆盖主体、用途、接收方和期限。设计成果归属、修改使用权、可复用部分及独家销售范围应另行书面约定；网页服务介绍不能替代已经生效的协议。' : 'Before sharing sensitive designs, confirm whether an NDA is signed and which parties, purposes, recipients and duration it covers. Agree separately on ownership of deliverables, modification rights, reusable components and exclusive selling scope. A website service description is not an executed agreement.' },
    { q: zh ? '出货后发现质量问题怎么办？' : 'What happens if a quality issue is found after shipment?', a: zh ? '记录批次、数量、照片和问题样品，及时与双方指定联系人核对签样规格及检验记录。下单前约定通知流程、验收标准、调查安排，以及适用时的返工、补货、费用和责任划分。赔付或保险保障以有效合同及保单范围为准，不作自动全额承担的承诺。' : 'Record the batch, affected quantity, photos and example defects, then review them with the agreed contacts against approved specifications and inspection records. Before ordering, agree on notification, acceptance criteria, investigation and any applicable rework, replacement, costs and responsibilities. Compensation or insurance depends on the effective contract and policy scope, not an automatic full-cost guarantee.' },
  ];
}
