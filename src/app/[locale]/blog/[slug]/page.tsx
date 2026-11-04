import type { Metadata } from "next";
import { buildLocalizedAlternates, htmlLang, SITE } from "@/lib/seo";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getPostCopy, getPostIndexableLocales, isPostIndexableLocale, posts } from "@/data/posts";
import { quoteGuides } from "@/data/buyer-guides";
import { getPostAuthor } from "@/data/authors";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ShareButtons from "@/components/ui/ShareButtons";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

const ARTICLE_UI = {
  en: {
    titleSuffix: "LovelyJoy Blog", by: "By ", role: "Sourcing & Production Team, LovelyJoy", updated: "Updated: ", quick: "Quick Answer",
    tocAria: "On this page", tocTitle: "Jump to your buying question", references: "Official References",
    referenceNote: "The article identifies which points these references support. A citation does not imply endorsement of LovelyJoy or its products.",
    rfqTitle: "Turn Your Buying Questions Into a Clear RFQ", rfqBody: "List size, quantity per design, materials, packaging, destination market and arrival date. Mark unknown items for review; pricing and project terms require written confirmation.",
    rfqButton: "Use the RFQ Template", serviceButton: "Explore Manufacturing Services", terms: "Source for company terms: ", profile: "published company and sourcing profile",
    boundary: ". Buying guidance is not a test report or customer case study.", related: "Related Posts", imageAlt: "plush toy industry blog",
  },
  zh: {
    titleSuffix: "爱儿采 LovelyJoy 博客", by: "作者：", role: "LovelyJoy 采购与生产团队", updated: "更新：", quick: "先看结论",
    tocAria: "本文目录", tocTitle: "按你的采购问题阅读", references: "官方参考资料",
    referenceNote: "上文已注明相关资料支持的具体事项；引用官方资料不代表本公司或产品获得其认可。",
    rfqTitle: "把采购问题变成一份清晰的询价", rfqBody: "按每款列出尺寸、数量、材料、包装、目标市场与到货日期。未知项标记为待确认；报价与项目条件以书面确认为准。",
    rfqButton: "使用现有 RFQ 模板", serviceButton: "查看定制生产服务", terms: "企业条款来源：", profile: "公开企业与采购资料",
    boundary: "。采购建议不是测试报告或客户案例。", related: "相关文章", imageAlt: "毛绒玩具行业博客",
  },
  es: {
    titleSuffix: "Blog de LovelyJoy", by: "Por ", role: "Equipo de Compras y Producción de LovelyJoy", updated: "Actualizado: ", quick: "Respuesta rápida",
    tocAria: "En esta página", tocTitle: "Ir a tu pregunta de compra", references: "Referencias oficiales",
    referenceNote: "El artículo indica qué puntos respalda cada referencia. La cita no implica que la fuente avale a LovelyJoy ni a sus productos.",
    rfqTitle: "Convierte tus preguntas de compra en una RFQ clara", rfqBody: "Indica tamaño, cantidad por diseño, materiales, empaque, mercado de destino y fecha necesaria. Marca lo desconocido para revisión; precios y condiciones requieren confirmación escrita.",
    rfqButton: "Usar la plantilla de RFQ", serviceButton: "Ver servicios de fabricación", terms: "Fuente de los datos de la empresa: ", profile: "perfil público de empresa y compras",
    boundary: ". Esta orientación no es un informe de ensayo ni un caso de cliente.", related: "Artículos relacionados", imageAlt: "blog de fabricación de peluches",
  },
  pt: {
    titleSuffix: "Blog da LovelyJoy", by: "Por ", role: "Equipe de Compras e Produção da LovelyJoy", updated: "Atualizado: ", quick: "Resposta rápida",
    tocAria: "Nesta página", tocTitle: "Ir para sua pergunta de compra", references: "Referências oficiais",
    referenceNote: "O artigo identifica quais pontos cada referência sustenta. A citação não implica endosso da LovelyJoy ou de seus produtos.",
    rfqTitle: "Transforme suas dúvidas de compra em uma RFQ clara", rfqBody: "Informe tamanho, quantidade por design, materiais, embalagem, mercado de destino e data necessária. Marque itens indefinidos para análise; preços e condições exigem confirmação por escrito.",
    rfqButton: "Usar o modelo de RFQ", serviceButton: "Ver serviços de fabricação", terms: "Fonte dos dados da empresa: ", profile: "perfil público da empresa e de compras",
    boundary: ". Esta orientação não é um relatório de ensaio nem um caso de cliente.", related: "Artigos relacionados", imageAlt: "blog de fabricação de pelúcias",
  },
} as const;

function getArticleUi(locale: string) {
  return ARTICLE_UI[locale as keyof typeof ARTICLE_UI] ?? ARTICLE_UI.en;
}

export async function generateStaticParams() {
  const params = [];
  for (const locale of routing.locales) {
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  const copy = getPostCopy(post, locale);
  const ui = getArticleUi(locale);
  const shouldIndex = isPostIndexableLocale(post, locale);
  const localizedLocales = getPostIndexableLocales(post);

  return {
    title: `${copy.title} | ${ui.titleSuffix}`,
    description: copy.excerpt,
    alternates: buildLocalizedAlternates(locale, `/blog/${slug}`, localizedLocales),
    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: { index: shouldIndex, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      title: copy.title,
      description: copy.excerpt,
      type: "article",
      locale: htmlLang(shouldIndex ? locale : "en").replace("-", "_"),
      publishedTime: post.date,
      modifiedTime: post.modifiedDate ?? post.date,
      images: [{ url: post.image, width: 1200, height: 630 }],
    },
  };
}

function ArticleJsonLd({
  post,
  locale,
}: {
  post: (typeof posts)[number];
  locale: string;
}) {
  const copy = getPostCopy(post, locale);
  const author = getPostAuthor();
  const pageLocale = isPostIndexableLocale(post, locale) ? locale : "en";
  const pageUrl = `${SITE.url}/${pageLocale}/blog/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    inLanguage: htmlLang(pageLocale),
    headline: copy.title,
    description: copy.excerpt,
    image: `https://lovelyjoy.cn${post.image}`,
    datePublished: post.date,
    dateModified: post.modifiedDate ?? post.date,
    citation: post.sources?.map((source) => source.url),
    // Author @type follows the author record: Person once a real human is set,
    // Organization until then. Publisher always stays the Organization.
    author: {
      "@type": author.type,
      name: author.name,
      url: `https://lovelyjoy.cn/${locale === "zh" ? "zh" : "en"}/authors/${author.slug}`,
    },
    publisher: {
      "@type": "Organization",
      // @id merges this node with the canonical homepage Organization entity.
      "@id": "https://lovelyjoy.cn/#organization",
      name: "LovelyJoy 爱儿采",
      url: "https://lovelyjoy.cn",
      logo: {
        "@type": "ImageObject",
        url: "https://lovelyjoy.cn/images/brand/logo-color.jpeg",
        width: 3780,
        height: 2126,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const copy = getPostCopy(post, locale);
  const ui = getArticleUi(locale);
  const nav = await getTranslations({ locale, namespace: "nav" });
  const tBlog = await getTranslations({ locale, namespace: "blog" });
  const author = getPostAuthor();

  const { title, content, takeaway } = copy;
  const sections = [...content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g)].map((match) => ({ id: match[1], title: match[2] }));
  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === "zh" ? "zh-CN" : locale === "es" ? "es-419" : locale === "pt" ? "pt-BR" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const related = (post.relatedSlugs
    ? post.relatedSlugs.map((slug) => posts.find((item) => item.slug === slug)).filter((item): item is (typeof posts)[number] => Boolean(item))
    : quoteGuides.filter((item) => item.slug !== post.slug)).slice(0, 2);

  return (
    <>
      <ArticleJsonLd post={post} locale={locale} />

      {/* Breadcrumb */}
      <section className="bg-bg-sky pt-6">
        <Container>
          <Breadcrumb
            locale={locale}
            currentPath={`/blog/${slug}`}
            items={[
              { label: nav("home"), href: "/" },
              { label: tBlog("title"), href: "/blog" },
              { label: title },
            ]}
          />
        </Container>
      </section>

      {/* Hero Image */}
      {!takeaway && <section className="bg-bg-sky pb-8">
        <Container>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9]">
              <Image
                src={post.image}
                alt={`${title} — LovelyJoy ${ui.imageAlt}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>
          </div>
        </Container>
      </section>}

      {/* Article Content */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          <article className="mx-auto max-w-3xl">
            <header className="mb-8">
              <time dateTime={post.date} className="text-sm text-brown/50">{formattedDate}</time>
              {post.modifiedDate && <span className="ml-3 text-sm text-brown/60">{ui.updated}<time dateTime={post.modifiedDate}>{post.modifiedDate}</time></span>}
              <h1 className="mt-2 text-3xl font-bold text-brown md:text-4xl">
                {title}
              </h1>
              <p className="mt-3 text-sm text-brown/60">
                {ui.by}
                <Link
                  href={`/authors/${author.slug}`}
                  className="font-semibold text-sky-brand hover:underline"
                >
                  {author.name}
                </Link>
                <span className="text-brown/40"> · {ui.role}</span>
              </p>
            </header>

            {takeaway && (
              <section aria-labelledby="quick-answer-heading" className="mb-8 rounded-2xl border-l-4 border-sky-brand bg-bg-sky p-6" data-buyer-answer>
                <h2 id="quick-answer-heading" className="font-bold text-brown">{ui.quick}</h2>
                <p className="mt-3 leading-relaxed text-brown/80">{takeaway}</p>
              </section>
            )}
            {sections.length > 0 && (
              <nav aria-label={ui.tocAria} className="mb-10 rounded-2xl border border-brown/10 p-6">
                <p className="mb-3 font-semibold text-brown">{ui.tocTitle}</p>
                <ul className="space-y-2 text-sm text-brown/75">
                  {sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="underline decoration-brown/20 underline-offset-4 hover:text-sky-brand">{section.title}</a></li>)}
                </ul>
              </nav>
            )}
            <div
              className="max-w-none text-brown/75 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brown [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_p]:my-4 [&_p]:leading-relaxed [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2 [&_li]:leading-relaxed [&_strong]:text-brown [&_a]:text-sky-brand [&_a]:underline [&_table]:my-6 [&_table]:w-full [&_table]:text-left [&_table]:text-sm [&_th]:border-b [&_th]:border-brown/15 [&_th]:bg-bg-warm [&_th]:p-3 [&_th]:align-top [&_td]:border-b [&_td]:border-brown/10 [&_td]:p-3 [&_td]:align-top [&_td]:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: content }}
            />

            {post.sources && post.sources.length > 0 && (
              <section aria-labelledby="article-sources-heading" className="mt-10 border-t border-brown/10 pt-6" data-article-sources>
                <h2 id="article-sources-heading" className="text-lg font-bold text-brown">{ui.references}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {post.sources.map((source) => <li key={source.url}><a href={source.url} className="text-sky-brand underline underline-offset-4">{source.title}</a></li>)}
                </ul>
                <p className="mt-3 text-sm leading-relaxed text-brown/65">{ui.referenceNote}</p>
              </section>
            )}

            <aside aria-labelledby="article-rfq-heading" className="mt-10 rounded-2xl border border-sky-brand/20 bg-bg-warm p-6 md:p-8" data-article-rfq>
              <h2 id="article-rfq-heading" className="text-xl font-bold text-brown">{ui.rfqTitle}</h2>
              <p className="mt-3 leading-relaxed text-brown/75">{ui.rfqBody}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="/rfq-template">{ui.rfqButton}</Button>
                <Button href={post.servicePath ?? "/oem-plush-manufacturer"} variant="outline">{ui.serviceButton}</Button>
              </div>
              <p className="mt-5 text-sm text-brown/65">
                {ui.terms}
                <Link href="/about#company-profile" className="underline underline-offset-4">{ui.profile}</Link>
                {ui.boundary}
              </p>
            </aside>

            {/* Share Buttons */}
            <div className="mt-12 border-t border-brown/10 pt-8">
              <ShareButtons title={title} />
            </div>
          </article>
        </Container>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="bg-bg-sky py-12 md:py-16">
          <Container>
            <h2 className="mb-8 text-center text-2xl font-bold text-brown">
              {ui.related}
            </h2>
            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
              {related.map((item) => {
                const itemCopy = getPostCopy(item, locale);
                const itemTitle = itemCopy.title;
                const itemExcerpt = itemCopy.excerpt;

                return (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group overflow-hidden rounded-2xl border border-brown/10 bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={`${itemTitle} — LovelyJoy ${ui.imageAlt}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-brown group-hover:text-sky-brand transition-colors duration-200">
                        {itemTitle}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-brown/60">
                        {itemExcerpt}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-brand">
                        {tBlog("readMore")}{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
