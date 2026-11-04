import { buildAlternates } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import ProcurementBrief from "@/components/services/ProcurementBrief";
import ServiceFaq from "@/components/services/ServiceFaq";
import { Gift, PartyPopper, Calendar, DollarSign, Package, Tag, CheckCircle, Truck } from "lucide-react";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isZh = locale === "zh";
  return {
    title: isZh
      ? "礼品毛绒玩具定制_活动赠品/促销礼品 OEM 厂家 | 爱儿采 LovelyJoy"
      : "Promotional Plush Toy Manufacturer | Custom Gift & Event Plush OEM | LovelyJoy"
    ,
    description: isZh
      ? "爱儿采承接礼品与活动毛绒玩具定制项目：节庆礼盒、促销伴手礼、品牌周边、会员礼品、企业团建。预算可控、交期稳定、包装一体化，起订量按尺寸分档、公开透明。"
      : "LovelyJoy manufactures promotional and event plush toys: holiday gift sets, giveaways, brand merch, member rewards, and corporate gifts. Budget-controlled, on-time delivery, integrated packaging, and size-tiered MOQs published upfront.",
    alternates: buildAlternates(locale, "/gift-plush-custom"),
  };
}

function BuyerFaq({ isZh }: { isZh: boolean }) {
  const faqs = isZh
    ? [
        { q: "活动礼品类项目适合做哪些毛绒产品？", a: "最常见的是小尺寸毛绒（10-20cm 挂件/公仔/钥匙扣），因为单价低、礼品装易落地。礼盒类项目会搭配 25cm 中号公仔 + 包装盒+卡片。节庆活动会做限定造型（圣诞熊/生肖款/情人节爱心熊等）。" },
        { q: "有没有适合低预算的定制方案？", a: "可从版型、尺寸、面料、刺绣复杂度和包装控制成本。小尺寸也需要达到对应的每款起订量；单价须按最终规格和采购数量报价，包装、测试及运费应分别确认。" },
        { q: "包装是否可以一起定制？", a: "可以，推荐一起做——包装是礼品感的关键。常见组合：OPP 袋 + 品牌吊牌（最经济）/ 彩盒 + 卡片（中档）/ 烫金礼盒 + 蝴蝶结 + 贺卡（高端）。包装设计我们有专门团队，可按你的 VI 规范做。" },
        { q: "活动前多久要下单？", a: "先提供活动到货日期和收货国家，再倒推计划。常规打样参考 7–15 个工作日，量产参考样品确认后 30–45 天，修改、包装审批、测试、运输与清关另计。旺季排期和加急可行性按项目确认，不以生产周期代替到货承诺。" },
        { q: "可以做节日限定款吗？", a: "可以。我们常年承接圣诞/新年/情人节/中秋/万圣节/七夕等节日限定项目。也支持品牌日/周年庆等客户专属节日版。一次打样出多款（如同一形象的春节/圣诞两版）可共用版型节省成本。" },
        { q: "最小起订量多少？礼品项目有灵活起订吗？", a: "礼品项目与常规产品一致，起订量按尺寸分档：20cm 以下 3,600 件，20–35cm 2,400 件，35–50cm 1,200 件，50cm 以上 800 件（均为每款），下单前公开透明。" },
      ]
    : [
        { q: "Which plush work best for promotional gifts?", a: "Small plush (10-20 cm keychains, small characters) are most popular — low unit cost and gift-ready. Gift-set projects often pair a 25 cm mid-size plush with a box and card. Seasonal programs use limited-edition shapes (Christmas bears, zodiac editions, Valentine's heart bears, etc.)." },
        { q: "Do you have low-budget promotional options?", a: "Cost can be managed through the pattern, size, fabric, embroidery complexity and packaging. Small plush still needs to meet its per-design MOQ. Pricing requires the final specification and order quantity; confirm packaging, testing and freight separately." },
        { q: "Can packaging be customized too?", a: "Absolutely — and we recommend it. Packaging is what makes it feel like a gift. Common tiers: poly bag + branded hang tag (budget), color box + card (mid), foil-stamped gift box + ribbon + greeting card (premium). Our in-house packaging team designs to your VI guidelines." },
        { q: "How far in advance should I place an order?", a: "Share your required arrival date and receiving country so the schedule can be planned backwards. Standard sampling takes 7–15 working days and production takes 30–45 days after sample approval. Revisions, packaging approval, testing, freight and customs need additional time. Peak-season scheduling and rush feasibility are project-specific; production time is not an arrival-date guarantee." },
        { q: "Can you do limited-edition holiday designs?", a: "Yes. Regular projects include Christmas, New Year, Valentine's, Mid-Autumn, Halloween, and Qixi editions. We also support brand-specific holidays (product launches, anniversaries). Running multiple editions of one character (e.g. CNY + Christmas) shares patterns to cut costs." },
        { q: "What is the MOQ? Flexibility for gift projects?", a: "Gift projects follow our standard size-tiered MOQs: 3,600 pcs for plush under 20 cm, 2,400 pcs for 20–35 cm, 1,200 pcs for 35–50 cm, and 800 pcs for plush over 50 cm — per design, published upfront." },
      ];

  return <ServiceFaq isZh={isZh} faqs={faqs} />;
}

export default async function GiftPlushCustomPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isZh = locale === "zh";
  const nav = await getTranslations({ locale, namespace: "nav" });

  const scenarios = isZh
    ? [
        { icon: PartyPopper, t: "品牌促销活动", d: "新品发布 / 双 11 / 黑五限时礼品" },
        { icon: Calendar, t: "节庆限定礼品", d: "圣诞、春节、情人节、中秋、七夕、万圣节" },
        { icon: Gift, t: "会员日礼品", d: "高阶会员专属、周年庆感谢礼、注册赠礼" },
        { icon: Package, t: "企业礼盒定制", d: "客户答谢礼、团建福利、渠道商礼包" },
        { icon: Tag, t: "展会与现场活动", d: "展会伴手礼、发布会入场礼、现场抽奖" },
        { icon: Truck, t: "跨境电商伴手礼", d: "订单加赠 / 满减赠品 / 独立站感谢包" },
      ]
    : [
        { icon: PartyPopper, t: "Brand promotions", d: "Product launches, 11/11, Black Friday limited gifts." },
        { icon: Calendar, t: "Holiday limited editions", d: "Christmas, Lunar New Year, Valentine's, Mid-Autumn, Qixi, Halloween." },
        { icon: Gift, t: "Member-day rewards", d: "Premium-tier exclusives, anniversary thank-you's, sign-up perks." },
        { icon: Package, t: "Corporate gift sets", d: "Client thank-you boxes, team-building kits, channel-partner gifts." },
        { icon: Tag, t: "Expo & on-site events", d: "Booth giveaways, launch-event entrance gifts, on-site raffles." },
        { icon: Truck, t: "Cross-border freebies", d: "Order-add-on, threshold bonus, DTC thank-you packs." },
      ];

  const budgetTiers = isZh
    ? [
        { tier: "经济款", feat: ["10-15cm 小尺寸", "通用版型换色", "OPP 袋 + 品牌吊牌", "适合大批量活动伴手礼"] },
        { tier: "标准款", feat: ["20-30cm 中号尺寸", "定制形象+品牌刺绣", "彩盒 + 品牌卡片", "适合品牌礼盒与会员礼品"] },
        { tier: "高端款", feat: ["30-45cm 大号/礼盒组合", "高端面料+精细做工", "烫金礼盒 + 贺卡 + 包装袋", "适合 VIP 客户答谢与限量款"] },
      ]
    : [
        { tier: "Budget", feat: ["10-15 cm small size", "Standard pattern, color change only", "Poly bag + branded hang tag", "High-volume event giveaways"] },
        { tier: "Standard", feat: ["20-30 cm mid-size", "Custom character + brand embroidery", "Color box + branded card", "Brand gift boxes & member rewards"] },
        { tier: "Premium", feat: ["30-45 cm large / gift-set combo", "Premium fabric & fine workmanship", "Foil gift box + greeting card + tote", "VIP thank-you & limited editions"] },
      ];

  return (
    <>
      <section className="bg-gradient-to-br from-sky-brand to-sky-brand-dark py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {isZh ? "礼品毛绒玩具定制服务" : "Promotional & Gift Plush Toy Manufacturing"}
            </h1>
            <p className="mt-4 text-lg text-white/85 md:text-xl">
              {isZh
                ? "适用于活动赠品、节庆礼盒、品牌周边、会员礼品与企业团建"
                : "Ideal for event giveaways, holiday gift sets, brand merch, member rewards, and corporate gifting"}
            </p>
          </div>
        </Container>
      </section>

      <Container>
        <Breadcrumb
          locale={locale}
          currentPath="/gift-plush-custom"
          items={[
            { label: nav("home"), href: "/" },
            { label: isZh ? "礼品毛绒玩具定制" : "Promotional Plush" },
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

      <ProcurementBrief locale={locale} path="/gift-plush-custom" />

      {/* Scenarios */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "礼品毛绒玩具适合哪些营销场景" : "Where Gift Plush Shows Up Best"}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {scenarios.map((s) => (
              <div key={s.t} className="flex items-start gap-3 rounded-xl bg-bg-warm p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-brand/10">
                  <s.icon className="h-5 w-5 text-sky-brand" />
                </div>
                <div>
                  <h3 className="font-bold text-brown">{s.t}</h3>
                  <p className="mt-1 text-sm text-brown-light">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Budget Tiers */}
      <section className="py-16 md:py-24 bg-bg-warm">
        <Container>
          <SectionHeading
            title={isZh ? "三档预算方案参考" : "Three Budget Tiers"}
            subtitle={isZh ? "根据场景与预算匹配尺寸、工艺、包装组合" : "Match size, craft, and packaging to your scenario and budget"}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetTiers.map((b) => (
              <div key={b.tier} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-brown">{b.tier}</h3>
                  <DollarSign className="h-5 w-5 text-sky-brand" />
                </div>
                <p className="mt-2 font-semibold text-brown-light">{isZh ? "按确认规格报价" : "Quoted to your specification"}</p>
                <ul className="mt-4 space-y-2">
                  {b.feat.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-brown-light">
                      <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-sky-brand" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-brown-light">
            {isZh
              ? "以上为规格与包装组合示例，并非固定报价。每款均按成品尺寸确认起订量；具体单价、包装、测试及运费在需求审核后分别确认。"
              : "These are specification and packaging examples, not fixed prices. MOQ applies per design according to finished size. Confirm unit pricing, packaging, testing and freight after your brief has been reviewed."}
          </p>
        </Container>
      </section>

      {/* Packaging */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <SectionHeading
            title={isZh ? "支持的品牌包装与吊牌" : "Branded Packaging & Tag Options"}
          />
          <div className="mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(isZh
              ? [
                  "定制吊牌（纸质/硬卡/烫金）",
                  "品牌织标（缝入式/可拆式）",
                  "OPP 袋（透明/磨砂/印品牌）",
                  "彩盒与展示盒（单色/四色印刷）",
                  "高端烫金礼盒（含内衬托盘）",
                  "手提袋与手拎礼盒套装",
                  "品牌贺卡 / 说明卡 / 手写感谢卡",
                  "节日主题包装（圣诞/春节限定版）",
                ]
              : [
                  "Custom hang tags (paper, thick card, foil-stamped)",
                  "Woven brand labels (sewn-in or removable)",
                  "Poly bags (clear, frosted, brand-printed)",
                  "Color boxes and display boxes (1-color or CMYK print)",
                  "Premium foil gift boxes with molded inserts",
                  "Shopping bags and handle-box gift sets",
                  "Branded greeting cards, story cards, handwritten-style cards",
                  "Holiday-themed packaging (Christmas / CNY limited editions)",
                ]
            ).map((t) => (
              <div key={t} className="flex items-start gap-3 rounded-xl bg-bg-warm p-4">
                <CheckCircle className="h-5 w-5 mt-0.5 shrink-0 text-sky-brand" />
                <span className="text-sm text-brown">{t}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-bg-warm">
        <Container>
          <SectionHeading
            title={isZh ? "活动项目交付时间线" : "Event Project Timeline"}
            subtitle={isZh ? "从到货日期倒推，生产与运输分别确认" : "Plan backwards from arrival, with production and freight confirmed separately"}
          />
          <div className="mx-auto max-w-3xl space-y-3">
            {(isZh
              ? [
                  { t: "需求", d: "确认活动到货日期、目的地、每款数量与预算范围。" },
                  { t: "打样", d: "常规打样参考 7–15 个工作日，复杂设计另行确认。" },
                  { t: "审批", d: "确认修改样、包装稿、标签及适用测试；按实际审批进度留时间。" },
                  { t: "量产", d: "样品确认后常规生产参考 30–45 天，具体以确认排期为准。" },
                  { t: "检验", d: "按商定检验标准审核产品与包装，核对出货文件。" },
                  { t: "运输", d: "按目的地与运输方式另计运输、清关及入库时间。" },
                ]
              : [
                  { t: "Brief", d: "Confirm arrival date, destination, quantity per design and budget scope." },
                  { t: "Sample", d: "Allow 7–15 working days for standard sampling; review complex designs separately." },
                  { t: "Approve", d: "Approve revisions, packaging, labels and applicable testing, allowing time for buyer review." },
                  { t: "Produce", d: "Standard production takes 30–45 days after sample approval, subject to the confirmed schedule." },
                  { t: "Inspect", d: "Review products and packaging against agreed criteria and check shipping documents." },
                  { t: "Ship", d: "Allow freight, customs and warehouse receiving time for your destination and transport method." },
                ]
            ).map((s, i) => (
              <div key={s.t} className="flex gap-4 rounded-xl bg-white p-4">
                <div className="flex h-10 w-20 shrink-0 items-center justify-center rounded-lg bg-sky-brand text-white font-bold text-sm">{s.t}</div>
                <p className="flex-1 text-sm text-brown-light self-center">
                  <span className="mr-2 text-brown/40">{i + 1}.</span>{s.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <BuyerFaq isZh={isZh} />

      <section className="py-16 md:py-24 bg-gradient-to-br from-sky-brand to-sky-brand-dark">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              {isZh ? "策划活动礼品？先报一个预算我们给方案" : "Planning an Event Gift? Share a Budget and We'll Propose"}
            </h2>
            <p className="mt-4 text-lg text-white/80">
              {isZh
                ? "告诉我们活动到货日期、收货国家、每款数量和预算，便于核对产品与包装方案。"
                : "Share your event arrival date, receiving country, quantity per design and budget so we can review product and packaging options."}
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="secondary" size="lg">
                {isZh ? "获取礼品定制方案" : "Get a Gift Plush Proposal"}
              </Button>
            </div>
            <p className="mt-4 text-sm text-white/60">
              {isZh
                ? "邮箱: info@lovelyjoytoy.com · WhatsApp: +1 (626) 586 7567"
                : "Email: info@lovelyjoytoy.com · WhatsApp: +1 (626) 586 7567"}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
