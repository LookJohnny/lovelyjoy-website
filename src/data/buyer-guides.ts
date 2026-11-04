import type { BlogPost } from "./posts";
import { COMPANY_FACTS } from "./company-facts";
import { productionGuides } from "./production-guides";

const quantities = COMPANY_FACTS.moqTiers.map((tier) => tier.pcs.toLocaleString("en-US"));
const sizesZh = ["小于 20 cm", "20–35 cm", "35–50 cm", "大于 50 cm"];
const moqRows = (zh: boolean) => COMPANY_FACTS.moqTiers.map((tier, i) =>
  `<tr><th scope="row">${zh ? sizesZh[i] : tier.size}</th><td>${quantities[i]} ${zh ? "件 / 款" : "pieces / design"}</td></tr>`
).join("");

export const quoteGuides: BlogPost[] = [
  {
    slug: "custom-plush-toy-cost",
    titleEn: "How Much Do Custom Plush Toys Cost? A Bulk-Order Quote Guide",
    titleCn: "定制毛绒玩具多少钱？批量采购成本与报价核对指南",
    excerptEn: "Compare custom plush quotes by size, quantity, design, sampling, packaging, testing and freight. Use a line-by-line checklist before choosing a supplier.",
    excerptCn: "按尺寸、每款数量、设计、打样、包装、测试与运输逐项核对毛绒玩具报价，避免只比较单价而漏掉项目费用。",
    takeawayEn: "There is no reliable custom plush unit price without a specification and quantity per design. Compare the complete quoted scope: production, development and samples, packaging, applicable testing, freight and destination charges. This guide explains how to request a comparable quote; it is not a price list or a factory quotation.",
    takeawayCn: "没有规格和每款数量，就无法给出可靠的定制毛绒玩具单价。比较报价时，应同时核对生产、开发与打样、包装、适用测试、运输及目的地费用。本指南说明如何取得可比较的报价，不是价格表，也不是工厂正式报价。",
    date: "2026-09-08",
    category: "guide",
    image: "/images/products/collection.jpeg",
    relatedSlugs: ["custom-plush-toy-moq"],
    servicePath: "/oem-plush-manufacturer",
    contentEn: `
<h2 id="quote-inputs">What information determines a custom plush quote?</h2>
<p>Start with one specification for each design, rather than a photo and a total budget. A front view alone may leave the depth, back construction and accessory attachment undefined. Supply the finished dimensions, reference views, fabric and filling preferences, face details, packaging, quantity per design, destination and required arrival date. Mark undecided items as requests for a recommendation.</p>
<p>Specify how height is measured: seated or standing, and whether ears or hanging loops are included. Ask suppliers to quote the same measurement and tolerance. A change in pose, panel count or embroidery area can alter the work even when the nominal height stays the same.</p>

<h2 id="cost-lines">Which costs belong in the quotation?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Cost line</th><th scope="col">What to confirm in writing</th></tr></thead><tbody>
<tr><th scope="row">Unit production</th><td>Price for each design and quantity; fabric, filling, construction and inspection scope included.</td></tr>
<tr><th scope="row">Design and sampling</th><td>Development deliverables, sample count, included revisions, sample courier costs and any conditional credit.</td></tr>
<tr><th scope="row">Setup and accessories</th><td>Pattern or embroidery setup, custom parts and tooling, ownership and charges on repeat orders.</td></tr>
<tr><th scope="row">Packaging</th><td>Woven labels, hangtags, barcodes, unit bags or boxes, master cartons and artwork setup; which items are already in the unit price.</td></tr>
<tr><th scope="row">Testing and inspection</th><td>Product and age scope, laboratory charges, samples consumed, retesting and any third-party shipment inspection.</td></tr>
<tr><th scope="row">Freight and destination</th><td>Named delivery point, shipment method, carton assumptions, insurance and which import or destination charges are included.</td></tr>
</tbody></table></div>
<p>Do not add a packaging or testing charge twice if it is already included. Conversely, an empty line is an unresolved cost, not confirmation that the service is free. Keep currencies consistent and note the quotation validity date.</p>

<h2 id="quantity-and-size">How do quantity and size affect the budget?</h2>
<p>Development and setup can be shared across the units of a design, while material, sewing, filling and packing recur across the order. That is a reason to request quantity-specific quotes, not proof of a fixed discount at a particular volume. A larger plush can require more material and shipping space; a smaller plush with many tiny parts can still be labor-intensive.</p>
<p>LovelyJoy's published MOQ is size-based and applies per design: ${quantities[0]} pieces below 20 cm, ${quantities[1]} at 20–35 cm, ${quantities[2]} at 35–50 cm and ${quantities[3]} above 50 cm. Confirm the tier at exactly 20, 35 or 50 cm. These are LovelyJoy's purchasing terms, not an industry-wide minimum. Colorway and custom-material requirements need separate confirmation.</p>
<p>For a 25 cm design, request the quotation against ${quantities[1]} pieces or your larger intended quantity. If you have two different designs, give each its own quantity and cost lines. Do not assume their combined total satisfies each design's MOQ.</p>

<h2 id="compare-quotes">How can two different quotes be compared fairly?</h2>
<ol>
<li>Send the same version of the artwork, specification, packaging brief and quantities to both suppliers.</li>
<li>Record inclusions and exclusions next to every cost line. Resolve missing amounts before calling one offer cheaper.</li>
<li>Compare the named delivery point and responsibilities, not just abbreviations such as EXW or FOB. Ask your forwarder or broker to clarify destination charges.</li>
<li>Compare the approval and payment milestones, inspection scope and revision policy alongside the total.</li>
<li>Separate a first-order budget from a reorder budget. Confirm which setup items can be reused, rather than assuming all development costs disappear.</li>
</ol>
<p>A useful reconciliation is: order production amount + separately charged development, samples and setup + separately charged packaging, testing and logistics. Divide the complete, consistently scoped amount by the order quantity only after resolving missing lines. This is arithmetic for comparing quotes, not a landed-cost or tax assessment.</p>

<h2 id="cost-tradeoffs">What can be changed before asking for a lower price?</h2>
<p>Ask for clearly defined alternatives: one standard fabric instead of a custom dye, embroidered detail instead of a separate sewn accessory where suitable, fewer removable pieces, or simpler unit packaging. Have the factory review appearance, construction, age suitability and testing implications. Do not remove required safety features or labels simply to reach a target unit price.</p>
<p>Compare alternatives against the same quantity and delivery scope. Retain the approved sample and a versioned specification so a lower quotation does not silently become a different product. No percentage saving is assumed here; only a revised quotation establishes the commercial difference.</p>

<h2 id="schedule-and-next-step">When should price and schedule be confirmed?</h2>
<p>LovelyJoy publishes ${COMPANY_FACTS.sampleLeadTime} for standard sampling and ${COMPANY_FACTS.productionLeadTime} for regular production. Design work, revisions, testing, packaging approvals, shipping and customs need separate allowances. A production finish date is not a warehouse arrival date.</p>
<p>Use the RFQ template below to submit the product, size, quantity per design, market, packaging and arrival target. Request a written quotation with its assumptions, validity, sample terms and delivery scope. Company terms in this guide come from the published sourcing profile; it contains no customer price, confidential quotation or claimed average factory cost.</p>`,
    contentCn: `
<h2 id="quote-inputs">哪些资料决定毛绒玩具报价？</h2>
<p>按每个设计准备同一版规格，而不是只发一张照片和总预算。正面图通常不能说明厚度、背面结构与配件连接方式。应提供成品尺寸、不同视角的参考资料、面料与填充偏好、面部细节、包装、每款数量、目的地和期望到货日期；未确定的项目标记为“请推荐方案”。</p>
<p>说明尺寸测量方式：坐高还是站高，是否含耳朵或挂环，以及允许公差。即使标称高度相同，姿态、裁片数量或绣花面积变化也可能改变制作工作量。比较报价前先对齐这些条件。</p>

<h2 id="cost-lines">报价应该包含哪些费用？</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">费用项</th><th scope="col">需要书面确认的内容</th></tr></thead><tbody>
<tr><th scope="row">生产单价</th><td>每款及对应数量的单价，包含的面料、填充、结构和检验范围。</td></tr>
<tr><th scope="row">开发与打样</th><td>设计交付物、样品数量、包含的修改轮次、样品快递费及有条件抵扣的约定。</td></tr>
<tr><th scope="row">制版与配件</th><td>纸样、绣花制版、定制部件和模具，相关权利及补单时是否重新收费。</td></tr>
<tr><th scope="row">标签与包装</th><td>织标、吊牌、条码、单品袋或盒、外箱及包装设计制作；哪些已计入单价。</td></tr>
<tr><th scope="row">测试与验货</th><td>产品与年龄范围、实验室费用、耗用样品、复测及第三方出货验货费用。</td></tr>
<tr><th scope="row">运输及目的地费用</th><td>约定交付地点、运输方式、装箱假设、保险及进出口相关费用由谁承担。</td></tr>
</tbody></table></div>
<p>已经包含在单价中的包装或测试费用不能重复相加；空白费用项也不表示免费。应统一币种，记录报价有效期，并将未知项目逐项澄清。</p>

<h2 id="quantity-and-size">数量和尺寸怎样影响预算？</h2>
<p>开发与准备工作可以分摊到同一设计的多件产品，而用料、缝制、填充和包装会随订单继续发生。因此应索取对应数量的报价，但不能预设达到某个数量就一定便宜某个百分比。大尺寸可能增加用料与运输体积，小尺寸如果细小配件很多，也可能需要较多工时。</p>
<p>LovelyJoy 公布的每款 MOQ 按尺寸分档：小于 20 cm 为 ${quantities[0]} 件，20–35 cm 为 ${quantities[1]} 件，35–50 cm 为 ${quantities[2]} 件，大于 50 cm 为 ${quantities[3]} 件。正好 20、35、50 cm 的边界需确认适用档位。这是本公司的采购条款，不是行业统一门槛；颜色拆分与定制材料要求另行确认。</p>
<p>以 25 cm 的一个设计为例，可按 ${quantities[1]} 件或更大的实际计划数量询价。如果有两个不同设计，应分别列数量和费用，不要把两款总数自动当作每款已达到 MOQ。</p>

<h2 id="compare-quotes">怎样公平比较两份报价？</h2>
<ol>
<li>给供应商相同版本的设计稿、规格、包装需求和数量。</li>
<li>逐项记录包含项与排除项，未知费用确认前不要认定某家更便宜。</li>
<li>比较约定交付地点和双方责任，不能只看 EXW、FOB 等缩写；目的地费用请货代或报关方协助澄清。</li>
<li>同时比较审批与付款节点、检验范围、样品修改条件。</li>
<li>首单和补单分开核算，逐项确认可复用的开发资料，不能默认补单没有准备费用。</li>
</ol>
<p>核对思路为：订单生产金额，加另收的开发、样品与准备费用，再加另收的包装、测试和物流费用。只有在范围一致、漏项已解决后，再除以数量比较每件分摊金额。这是报价核对方法，不代替到岸费用或税务评估。</p>

<h2 id="cost-tradeoffs">要求降价前，可以先讨论哪些设计取舍？</h2>
<p>请供应商提出边界清晰的替代方案，例如现有面料与定染面料、适用情况下的绣花细节与独立缝制配件、可拆部件数量或单品包装简化。外观、结构、年龄适用性和测试影响应一起评估，不能为了单价省掉必要的安全设计或标签。</p>
<p>用相同数量和交付范围比较方案，保留确认样与版本化规格，避免“降价”实际变成产品变化。本指南不预设节省比例，商业差异以重新确认的报价为准。</p>

<h2 id="schedule-and-next-step">何时确认价格与交期？</h2>
<p>LovelyJoy 公布的常规打样时间为 ${COMPANY_FACTS.sampleLeadTimeZh}，常规量产为 ${COMPANY_FACTS.productionLeadTimeZh}。开发、修改、测试、包装审批、运输及清关需另留时间；生产完成日期不等于仓库到货日期。</p>
<p>使用下方 RFQ 模板整理产品、尺寸、每款数量、市场、包装和到货目标，并要求书面报价列明假设、有效期、样品条款与交付范围。文中的企业条款来自公开采购资料，不包含客户价格、保密报价或未经核验的工厂平均成本。</p>`,
  },
  {
    slug: "custom-plush-toy-moq",
    titleEn: "Custom Plush Toy MOQ: Minimum Orders by Size and Design",
    titleCn: "毛绒玩具定制 MOQ：按尺寸与每款数量规划起订量",
    excerptEn: "See LovelyJoy's published MOQ tiers, plan multiple designs and colorways, and learn what to confirm before requesting samples or placing a bulk plush order.",
    excerptCn: "查看 LovelyJoy 公布的起订量分档，区分每款数量、颜色拆分和样品，按实际尺寸规划批量订单与询价资料。",
    takeawayEn: `LovelyJoy's published MOQ is per design: ${quantities[0]} pieces under 20 cm, ${quantities[1]} at 20–35 cm, ${quantities[2]} at 35–50 cm and ${quantities[3]} above 50 cm. Confirm exact boundary sizes and colorway splits with the factory. MOQ is not a universal industry rule, a sample quantity or a promise that unrelated designs can be combined.`,
    takeawayCn: `LovelyJoy 公布的 MOQ 按每款计算：小于 20 cm 为 ${quantities[0]} 件，20–35 cm 为 ${quantities[1]} 件，35–50 cm 为 ${quantities[2]} 件，大于 50 cm 为 ${quantities[3]} 件。边界尺寸与颜色拆分需工厂确认。MOQ 不是行业统一规则，不是样品数量，也不代表不同设计可以自动合并凑单。`,
    date: "2026-09-08",
    category: "guide",
    image: "/images/store/factory.jpeg",
    relatedSlugs: ["custom-plush-toy-cost"],
    servicePath: "/oem-plush-manufacturer",
    contentEn: `
<h2 id="minimum-order-table">What is LovelyJoy's minimum order quantity?</h2>
<p>Use the published size tiers below to prepare an initial brief. Confirm how the finished size is measured and the applicable tier before treating it as an accepted order. The adjacent ranges leave an ambiguity at exactly 20, 35 and 50 cm; this guide does not silently assign those boundary sizes to the cheaper tier.</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Finished size</th><th scope="col">Published MOQ</th></tr></thead><tbody>${moqRows(false)}</tbody></table></div>
<p>These figures come from LovelyJoy's shared public company facts. They are not a survey of the market or a claim that every factory requires the same quantities. The written project confirmation should identify the design, dimensions, color allocation, materials and packaging covered.</p>

<h2 id="per-design">Does MOQ apply per design, per color or per order?</h2>
<p>The published policy is per design. A different character or pattern should be listed separately rather than treated as another unit of the first design. For a shared pattern with several colors, ask the factory to confirm the color split, material availability and any minimum for custom dyeing or accessories. Do not assume every proposed color split is accepted.</p>
<p>Give each line a design ID and attach the corresponding artwork. Record the finished size, quantity for that design, colors and quantities per color, fabric, accessories and packaging. This makes the plan reviewable without relying on the total quantity in an email subject line.</p>

<h2 id="multi-design-example">How should a two-design order be planned?</h2>
<p>This is a quantity-planning example, not a customer case or price offer. Suppose a collection contains two different 25 cm characters. The published tier is ${quantities[1]} pieces for each design. If both are planned at that tier, the collection contains ${(COMPANY_FACTS.moqTiers[1].pcs * 2).toLocaleString("en-US")} pieces in total. Ordering ${quantities[1]} pieces split equally between those two designs would not meet the published per-design tier.</p>
<p>A 40 cm character uses the ${quantities[2]}-piece published tier, but changing the size simply to obtain a lower MOQ is not automatically cheaper. Review the unit quotation, shelf space, carton volume, retail positioning and available working capital together. Fewer pieces and a lower total project budget are different outcomes.</p>

<h2 id="why-moq">Why does MOQ vary between plush projects?</h2>
<p>Sampling and pattern preparation, material purchasing, embroidery setup, production organization and packaging can affect the economics of a run. Their effect depends on the specification and factory process. Ask which requirement is constraining your project instead of assuming that MOQ is determined by sewing time alone.</p>
<p>Separate the factory's per-design production minimum from any material, printed-packaging or accessory minimum. If a component requires more pieces than the finished-product order, confirm whether excess stock, storage, payment and future reuse are acceptable. Do not agree to unpriced leftover material as though it were free inventory.</p>

<h2 id="below-moq">What if my planned quantity is below MOQ?</h2>
<p>State the actual quantity and request a feasibility review; do not describe a likely exception as already approved. Alternatives to discuss include launching fewer designs, simplifying the specification or reviewing a different product format. None of these guarantees a lower minimum. A small consumer order and a repeatable bulk-manufacturing program may require different sourcing routes.</p>
<p>A sample can help assess a design before a bulk commitment, but it does not change the published production MOQ. Confirm sample charges, design work, revision rounds, ownership and any credit separately. Meeting MOQ does not automatically make design work or samples free.</p>

<h2 id="reorders-and-timing">Do reorders have the same requirements?</h2>
<p>Keep the approved sample, pattern version, material specification, labels and packaging files as a reorder reference. Confirm stock, setup requirements, color matching, quantity and the available production slot again. A previous order is useful context, not a guarantee that every future quantity or delivery date is accepted.</p>
<p>For initial planning, LovelyJoy publishes ${COMPANY_FACTS.sampleLeadTime} for standard sampling and ${COMPANY_FACTS.productionLeadTime} for regular production. Add allowances for development, revisions, testing and shipping. Provide the required arrival date rather than assuming that MOQ eligibility also reserves capacity.</p>

<h2 id="moq-rfq">What should I send to confirm MOQ?</h2>
<ul><li>Design ID and front, side and back references where available.</li><li>Finished dimensions, measurement method and proposed quantity per design.</li><li>Color allocation, fabric and filling preferences, accessories and packaging.</li><li>Target market, intended age, required documents and arrival date.</li><li>Any unresolved requirements clearly marked for advice.</li></ul>
<p>Use the existing RFQ template and ask for both the confirmed minimum and an itemized quotation. Read the cost guide next to distinguish a quantity threshold from the total cost of a launch.</p>`,
    contentCn: `
<h2 id="minimum-order-table">LovelyJoy 的最低起订量是多少？</h2>
<p>下表用于准备初步需求，订单接受前仍需确认成品测量方式与适用档位。公开区间在正好 20、35、50 cm 处存在边界需要澄清，本指南不会自行把边界尺寸分配到数量更低的档位。</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">成品尺寸</th><th scope="col">公布的 MOQ</th></tr></thead><tbody>${moqRows(true)}</tbody></table></div>
<p>数字来自 LovelyJoy 统一的公开企业资料，不是市场调查，也不代表所有工厂采用相同门槛。书面确认应对应具体设计、尺寸、颜色分配、材料与包装。</p>

<h2 id="per-design">MOQ 按款、按颜色，还是按整张订单计算？</h2>
<p>公布的政策为按每款计算。不同角色或不同纸样应分开列，不应自动视为第一款的追加数量。同一纸样采用多种颜色时，应确认颜色拆分、材料供应，以及定染或配件可能存在的最低要求，不能默认任何颜色比例都能生产。</p>
<p>给每款编设计编号，并对应设计稿、成品尺寸、该款总数、各颜色数量、面料、配件与包装。这样工厂可以逐项审核，而不是只看到邮件标题里的订单总件数。</p>

<h2 id="multi-design-example">两款产品的订单怎样计算？</h2>
<p>以下是数量规划示例，不是客户案例或价格承诺。假设一个系列包含两个不同的 25 cm 角色，公布档位为每款 ${quantities[1]} 件。两款都按该档位规划时，系列总数为 ${(COMPANY_FACTS.moqTiers[1].pcs * 2).toLocaleString("en-US")} 件。如果只是将 ${quantities[1]} 件平均分成两个设计，就没有达到公布的每款门槛。</p>
<p>40 cm 角色对应公布的 ${quantities[2]} 件档位，但为了降低件数而放大尺寸，不代表预算一定更低。应同时比较单价、货架空间、装箱体积、零售定位和资金安排。“件数少”与“项目总投入低”是两件事。</p>

<h2 id="why-moq">为什么不同毛绒项目的 MOQ 会不同？</h2>
<p>打样制版、材料采购、绣花准备、生产组织和包装都可能影响一批货的成本结构，实际影响取决于规格和工厂流程。应询问具体是哪项要求限制了项目，而不是认定起订量只由缝制时间决定。</p>
<p>把成品每款生产门槛与面料、印刷包装、配件的最低要求分开确认。如果某种材料必须采购的数量超过本单使用量，应说明余料的付款、保管、未来使用和费用安排。未标价的余料不能当作免费库存。</p>

<h2 id="below-moq">计划数量低于 MOQ 怎么办？</h2>
<p>直接说明实际数量并请求可行性审核，不把可能的例外说成已批准。可讨论减少首发款式、简化规格或调整产品形式，但这些变化均不保证降低 MOQ。个人少量定制与可持续补货的批量生产项目，也可能需要不同的采购路径。</p>
<p>样品用于批量承诺前评估设计，不会自动改变生产 MOQ。样品费、设计工作、修改轮次、相关权利和任何抵扣应单独确认；达到起订量不代表设计或样品自动免费。</p>

<h2 id="reorders-and-timing">补单是否沿用同样要求？</h2>
<p>保留确认样、纸样版本、材料规格、标签与包装文件作为补单依据，并重新确认库存、准备工作、颜色匹配、数量和生产档期。此前下过订单是重要参考，但不等于未来任何数量或日期都会被接受。</p>
<p>初步排期可参考 LovelyJoy 公布的常规打样 ${COMPANY_FACTS.sampleLeadTimeZh}、常规量产 ${COMPANY_FACTS.productionLeadTimeZh}，另留开发、修改、测试及运输时间。应提供实际到货目标，不能将达到 MOQ 等同于已预留产能。</p>

<h2 id="moq-rfq">确认起订量应该提交哪些资料？</h2>
<ul><li>设计编号，以及可提供的正面、侧面和背面参考。</li><li>成品尺寸、测量方式与每款计划数量。</li><li>颜色分配、面料填充偏好、配件和包装。</li><li>目标市场、适用年龄、所需文件和到货日期。</li><li>明确标记仍需工厂建议的事项。</li></ul>
<p>使用现有 RFQ 模板，同时确认起订量和分项报价。继续阅读成本指南，区分“数量门槛”与“整个项目需要投入多少钱”。</p>`,
  },
];

export const buyerGuides: BlogPost[] = [...quoteGuides, ...productionGuides];
