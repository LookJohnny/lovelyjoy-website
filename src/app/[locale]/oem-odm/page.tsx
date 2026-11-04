import { buildAlternates } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import OemOdmTimeline from "@/components/oem-odm/OemOdmTimeline";
import OemOdmCTA from "@/components/oem-odm/OemOdmCTA";
import ServiceFaq from "@/components/services/ServiceFaq";
import CertificationVerification from "@/components/trust/CertificationVerification";
import { COMPANY_FACTS } from "@/data/company-facts";
import { getDevelopmentFaqs, getManufacturingAnswers } from "@/data/manufacturing-answers";
import { Link } from "@/i18n/navigation";
import {
  Layers,
  Pencil,
  Users,
  Shield,
  Clock,
  Package,
  Factory,
  CheckCircle,
  Award,
} from "lucide-react";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "oemOdm.metadata" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: buildAlternates(locale, "/oem-odm"),
  };
}

export default async function OemOdmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isZh = locale === "zh";
  const t = await getTranslations({ locale, namespace: "oemOdm" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const faqs = getDevelopmentFaqs(locale);
  const answers = getManufacturingAnswers(locale);

  const oemVsOdm = isZh
    ? [
        {
          tag: "OEM",
          title: "客户出设计 · 工厂出生产",
          when: "适合已有成熟设计或参考样品的品牌",
          give: ["完整设计稿 / 版型 / Pantone 色号", "包装与吊牌设计文件", "数量与目标交期"],
          get: ["按确认规格打样、量产与包装", "商定质检计划及产品测试范围", "付款节点与交付责任以报价合同为准"],
        },
        {
          tag: "ODM",
          title: "客户出概念 · 工厂出设计 + 生产",
          when: "适合没有玩具设计能力、但有产品定位的品牌",
          give: ["创意 brief / 参考图 / 品牌 VI", "目标售价区间与定位", "包装与品牌期望"],
          get: ["约定设计交付物、结构方案与打样", "面料与工艺可行性评估", "设计费用与修改轮次需书面确认"],
        },
      ]
    : [
        {
          tag: "OEM",
          title: "You design · We manufacture",
          when: "For brands with existing designs or reference samples",
          give: ["Complete artwork / patterns / Pantone codes", "Packaging and tag design files", "Quantity and target deadline"],
          get: ["Sampling, production and packaging to approved specs", "Agreed QC plan and product-testing scope", "Payment milestones and delivery duties per contract"],
        },
        {
          tag: "ODM",
          title: "You bring the concept · We design and manufacture",
          when: "For brands without in-house toy design but with clear positioning",
          give: ["Creative brief / references / brand VI", "Target retail price range and positioning", "Packaging and brand expectations"],
          get: ["Agreed design deliverables, structure and sampling", "Material and craft feasibility review", "Written confirmation of design fees and revisions"],
        },
      ];

  const targetClients = isZh
    ? [
        { icon: Package, t: "品牌方", d: "自有品牌的 OEM 量产或 ODM 新品开发" },
        { icon: Users, t: "礼品 / 活动公司", d: "活动赠品、节庆礼盒、企业团建定制" },
        { icon: Layers, t: "跨境电商 / DTC 卖家", d: "Amazon/Shopify/独立站 SKU 开发与补货" },
        { icon: Shield, t: "IP 授权方与联名品牌", d: "按项目核对授权、工厂文件和品控要求" },
        { icon: Award, t: "连锁渠道与零售集团", d: "季节性 SKU、节庆限定、年度 PB 定制" },
        { icon: Factory, t: "贸易商 / 进口商", d: "需要稳定供应链的海外采购合作伙伴" },
      ]
    : [
        { icon: Package, t: "Brand owners", d: "OEM scale-up or ODM new-product development for own labels." },
        { icon: Users, t: "Gift & event companies", d: "Promotional gifts, holiday gift boxes, corporate team-building." },
        { icon: Layers, t: "Cross-border e-commerce & DTC", d: "Amazon, Shopify, DTC SKU development and replenishment." },
        { icon: Shield, t: "IP licensors & collab brands", d: "Project-specific licensing, factory-document and QC review." },
        { icon: Award, t: "Retail chains & PB programs", d: "Seasonal SKUs, holiday limiteds, annual private-label runs." },
        { icon: Factory, t: "Trading companies & importers", d: "Reliable supply-chain partner for overseas sourcing." },
      ];

  const materialsCrafts = isZh
    ? {
        materials: ["水晶超柔 (Crystal Super-soft)", "短毛绒 (Short Plush)", "天鹅绒 (Velboa)", "Minky", "雪尼尔 (Chenille)", "有机棉 (Organic Cotton)"],
        fillings: ["聚酯纤维填充", "记忆海绵", "重力球 / 沙包", "硬质塑料结构件", "蓬松填充物"],
        crafts: ["3D 立体绣花", "数码丝印", "热转印 Logo", "织标 (Woven Label)", "可拆换服装", "发声器 / LED / 香味模块"],
      }
    : {
        materials: ["Crystal Super-soft", "Short Plush", "Velboa", "Minky", "Chenille", "Organic Cotton"],
        fillings: ["Polyester fiber filling", "Memory foam", "Weighted beads / sand bags", "Rigid structural inserts", "Loft fill"],
        crafts: ["3D embroidery", "Digital silk-screen", "Heat-transfer logo", "Woven labels", "Removable costumes", "Sound modules / LED / scent capsules"],
      };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-brand to-sky-brand-dark py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {isZh ? "毛绒玩具 OEM 与 ODM 定制服务" : "Plush Toy OEM vs ODM Manufacturing Services"}
            </h1>
            <p className="mt-4 text-lg text-white/85 md:text-xl">{t("subtitle")}</p>
          </div>
        </Container>
      </section>

      <Container>
        <Breadcrumb
          locale={locale}
          currentPath="/oem-odm"
          items={[
            { label: nav("home"), href: "/" },
            { label: nav("oemOdm") },
          ]}
        />
        {/* Hub-and-spoke link to the custom-manufacturing hub */}
        <p className="pb-2 text-sm text-brown-light">
          {isZh ? (
            <>
              本页属于我们的{" "}
              <Link href="/oem-plush-manufacturer" className="font-semibold text-sky-brand underline">
                毛绒玩具定制工厂（OEM/ODM）
              </Link>{" "}
              服务体系。
            </>
          ) : (
            <>
              Part of our{" "}
              <Link href="/oem-plush-manufacturer" className="font-semibold text-sky-brand underline">
                custom plush toy manufacturing
              </Link>{" "}
              services.
            </>
          )}
        </p>
      </Container>

      {/* OEM vs ODM */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "OEM 与 ODM 的区别" : "OEM vs ODM — What's the Difference?"}
            subtitle={
              isZh
                ? "理解两者差异，选择最适合你阶段的合作方式"
                : "Understand the distinction and pick the model that fits your stage"
            }
          />
          <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
            {oemVsOdm.map((c) => (
              <div key={c.tag} className="rounded-2xl border-2 border-sky-brand/30 bg-white p-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-brand px-3 py-1 text-sm font-bold text-white">
                  {c.tag}
                </div>
                <h3 className="mt-3 text-xl font-bold text-brown">{c.title}</h3>
                <p className="mt-2 text-sm text-brown/60">{c.when}</p>
                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brown/50">
                      {isZh ? "客户提供" : "You provide"}
                    </p>
                    <ul className="mt-1 space-y-1">
                      {c.give.map((g) => (
                        <li key={g} className="flex items-start gap-2 text-sm text-brown-light">
                          <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-sky-brand" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brown/50">
                      {isZh ? "工厂负责" : "We handle"}
                    </p>
                    <ul className="mt-1 space-y-1">
                      {c.get.map((g) => (
                        <li key={g} className="flex items-start gap-2 text-sm text-brown-light">
                          <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-sky-brand" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Target Clients */}
      <section className="py-16 md:py-24 bg-bg-warm">
        <Container>
          <SectionHeading
            title={isZh ? "适合哪些客户" : "Who Should Work With Us"}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {targetClients.map((c) => (
              <div key={c.t} className="flex items-start gap-3 rounded-xl bg-white p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-brand/10">
                  <c.icon className="h-5 w-5 text-sky-brand" />
                </div>
                <div>
                  <h3 className="font-bold text-brown">{c.t}</h3>
                  <p className="mt-1 text-sm text-brown-light">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Materials & Crafts */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "支持的材质、填充与工艺" : "Materials, Fillings, and Crafts"}
            subtitle={isZh ? "供设计评估的选项，不代表每种材料均有库存或适用于所有年龄" : "Options for design review, not confirmation of stock or suitability for every age"}
          />
          <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: isZh ? "面料" : "Fabrics", icon: Layers, items: materialsCrafts.materials },
              { title: isZh ? "填充物" : "Fillings", icon: Package, items: materialsCrafts.fillings },
              { title: isZh ? "工艺与配件" : "Craft & Add-ons", icon: Pencil, items: materialsCrafts.crafts },
            ].map((g) => (
              <div key={g.title} className="rounded-2xl bg-bg-warm p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-brand/10">
                    <g.icon className="h-5 w-5 text-sky-brand" />
                  </div>
                  <h3 className="text-lg font-bold text-brown">{g.title}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {g.items.map((m) => (
                    <li key={m} className="flex items-start gap-2 text-sm text-brown-light">
                      <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-sky-brand" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-4xl text-sm leading-relaxed text-brown-light">
            {isZh ? '面料和填充需以成分规格及样品确认。有机或环保等宣称需要相应证明；加重填充、硬质件、电子或香味模块需要单独评估适用年龄、结构和测试要求。' : 'Confirm fabric and fill composition against specifications and samples. Organic or environmental claims require supporting evidence; weighted fills, rigid parts, electronic or scent modules need separate age, construction and testing review.'}
          </p>
        </Container>
      </section>

      {/* Existing 7-step Timeline (kept) */}
      <section className="py-16 md:py-24 bg-bg-warm">
        <Container>
          <SectionHeading
            title={isZh ? "开发与打样流程" : "Development & Sampling Process"}
            subtitle={isZh ? "标准化 7 步流程，全程透明可追踪" : "A 7-step standardized flow, fully transparent"}
          />
          <div className="mt-8">
            <OemOdmTimeline />
          </div>
        </Container>
      </section>

      {/* MOQ + Lead Time */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "MOQ、打样时间与量产周期" : "MOQ, Sampling, and Lead Time"}
          />
          <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Package,
                title: isZh ? "MOQ" : "MOQ",
                rows: COMPANY_FACTS.moqTiers.map((tier, i) => [isZh ? ['20 cm 以下', '20–35 cm', '35–50 cm', '50 cm 以上'][i] : tier.size, `${tier.pcs.toLocaleString('en-US')} ${isZh ? '件/款' : 'pcs/design'}`]),
              },
              {
                icon: Pencil,
                title: isZh ? "打样" : "Sampling",
                rows: isZh
                  ? [["常规打样", COMPANY_FACTS.sampleLeadTimeZh], ["ODM 设计", "按开发范围评估"], ["修改样", "按轮次与复杂度确认"]]
                  : [["Standard sampling", COMPANY_FACTS.sampleLeadTime], ["ODM design", "Scope-based estimate"], ["Revisions", "Confirm rounds and complexity"]],
              },
              {
                icon: Clock,
                title: isZh ? "量产" : "Production",
                rows: isZh
                  ? [["常规量产", COMPANY_FACTS.productionLeadTimeZh], ["加急可行性", "逐项目确认"], ["测试与运输", "单独预留时间"]]
                  : [["Standard production", COMPANY_FACTS.productionLeadTime], ["Rush feasibility", "Project-specific review"], ["Testing and freight", "Separate allowances"]],
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-brown/10 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-brand/10">
                    <c.icon className="h-5 w-5 text-sky-brand" />
                  </div>
                  <h3 className="text-lg font-bold text-brown">{c.title}</h3>
                </div>
                <table className="mt-4 w-full text-sm">
                  <tbody className="divide-y divide-brown/5">
                    {c.rows.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className="py-2 pr-3 text-left font-normal text-brown-light">{k}</th>
                        <td className="py-2 text-right font-semibold text-brown">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications & QC */}
      <section className="py-16 md:py-24 bg-bg-warm">
        <Container>
          <SectionHeading
            title={isZh ? "文件核验与质量控制" : "Document Verification & Quality Control"}
            subtitle={
              isZh
                ? "分别确认工厂审核、质量体系、产品测试和订单检验方案"
                : "Review factory audits, quality systems, product tests and the order inspection plan separately"
            }
          />
          <div className="mx-auto max-w-4xl">
            <CertificationVerification locale={locale} />
            <p className="mt-6 text-sm leading-relaxed text-brown-light">{answers.quality}</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-2">
              {(isZh
                ? ["原料进厂检", "裁片检", "生产中检", "成品检查", "出货前检查"]
                : ["Incoming material", "Cutting QC", "In-process QC", "Finished-goods review", "Pre-shipment review"]
              ).map((s, i) => (
                <div key={s} className="rounded-xl bg-white p-3 text-center">
                  <div className="text-sm font-bold text-sky-brand">{i + 1}</div>
                  <div className="mt-1 text-xs text-brown-light">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Compare suppliers using evidence, not an unverified competitor claim. */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "比较供应商时应核验什么？" : "What Should You Verify When Comparing Suppliers?"}
          />
          <div className="mx-auto max-w-4xl overflow-x-auto rounded-2xl border border-brown/10">
            <table className="w-full text-sm">
              <thead className="bg-bg-warm">
                <tr>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-brown">{isZh ? "采购事项" : "Sourcing decision"}</th>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-sky-brand">{isZh ? "索取的资料" : "Evidence to request"}</th>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-brown/60">{isZh ? "需要确认" : "What to agree"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown/10">
                {(isZh
                  ? [
                      ["交易与生产主体", "营业主体、生产地址、外协范围", "谁签约、谁生产、谁负责质量"],
                      ["报价包含项", "设计、样品、材料、包装、测试与运费明细", "费用、付款节点及变更处理"],
                      ["打样与审批", "设计交付物、首样规格及修改记录", "修改轮次、收费和签样节点"],
                      ["质量计划", "检验项目、抽检范围及记录示例", "验收限度、放行人及争议流程"],
                      ["工厂与产品文件", "对应主体、产品型号、范围和日期", "适用市场、文件缺口及补充责任"],
                      ["量产与交付", "材料准备、生产时段、运输方案", "进度沟通频率和到货目标"],
                    ]
                  : [
                      ["Contracting and production", "Business entity, site address and subcontracting scope", "Who contracts, manufactures and owns quality decisions"],
                      ["Quotation inclusions", "Design, sample, material, packaging, testing and freight items", "Charges, payment milestones and change handling"],
                      ["Sampling and approval", "Design deliverables, sample specs and revision history", "Revision rounds, fees and approval gates"],
                      ["Quality plan", "Inspection items, sampling scope and example records", "Acceptance criteria, release owner and dispute process"],
                      ["Factory and product records", "Entity, product model, scope and document dates", "Target market, document gaps and responsibilities"],
                      ["Production and delivery", "Material readiness, production slot and freight plan", "Update frequency and arrival target"],
                    ]
                ).map(([d, evidence, agreement]) => (
                  <tr key={d}>
                    <th scope="row" className="px-4 py-3 text-left font-medium text-brown">{d}</th>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2 text-brown">
                        <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-sky-brand" />
                        <span>{evidence}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2 text-brown/60">
                        <span>{agreement}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <ServiceFaq isZh={isZh} faqs={faqs} />
      <Container>
        <p className="mx-auto max-w-3xl pb-8 text-sm leading-relaxed text-brown-light">
          {isZh ? '准备下一步：' : 'Prepare the next step: '}
          <Link href="/rfq-template" className="font-semibold underline underline-offset-4">{isZh ? '整理 RFQ 需求' : 'Build your RFQ brief'}</Link>
          {' / '}
          <Link href="/about#company-profile" className="font-semibold underline underline-offset-4">{isZh ? '核对企业与采购资料' : 'Review company and sourcing facts'}</Link>
          {' / '}
          <Link href="/safety-certifications" className="font-semibold underline underline-offset-4">{isZh ? '查看附官方来源的文件指引' : 'Read the documentation guide with official sources'}</Link>
        </p>
      </Container>
      {/* Existing CTA */}
      <OemOdmCTA />
    </>
  );
}
