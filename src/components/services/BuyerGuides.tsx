import Container from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { quoteGuides } from "@/data/buyer-guides";
import { productionGuides } from "@/data/production-guides";
import { getPostCopy } from "@/data/posts";
import { ArrowRight } from "lucide-react";

export default function BuyerGuides({ locale }: { locale: string }) {
  const sectionCopy = {
    zh: { heading: "询价前，先把预算和数量说清楚", intro: "两份采购指南，帮助你明确费用范围、每款数量和需要工厂确认的问题。", cta: "阅读采购指南", workflow: "准备进入打样和生产？" },
    es: { heading: "Guías prácticas para desarrollar tu peluche", intro: "Ocho recursos en español para convertir conceptos —incluidas imágenes de IA— en muestras, materiales, producción, empaques y reposiciones controladas.", cta: "Leer la guía", workflow: "Del diseño a una reposición controlada" },
    pt: { heading: "Guias práticas para desenvolver sua pelúcia", intro: "Oito recursos em português para transformar conceitos —inclusive imagens de IA— em amostras, materiais, produção, embalagens e reposições controladas.", cta: "Ler o guia", workflow: "Do design a uma reposição controlada" },
    en: { heading: "Before You Request a Plush Quote", intro: "Two buying guides to clarify costs, quantities per design and the questions your factory needs to resolve.", cta: "Read the buying guide", workflow: "Moving Into Sampling and Production?" },
  } as const;
  const copy = sectionCopy[locale as keyof typeof sectionCopy] ?? sectionCopy.en;
  const showQuoteGuides = locale !== "es" && locale !== "pt";
  return (
    <section className="bg-bg-warm py-12 md:py-16" aria-labelledby="buyer-guides-heading" data-buyer-guides>
      <Container>
        <div className="mx-auto max-w-5xl">
          <h2 id="buyer-guides-heading" className="text-2xl font-bold text-brown md:text-3xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-brown/70">
            {copy.intro}
          </p>
          {showQuoteGuides && <div className="mt-6 grid gap-5 md:grid-cols-2">
            {quoteGuides.map((guide) => (
              <Link key={guide.slug} href={`/blog/${guide.slug}`} className="group rounded-2xl border border-brown/10 bg-white p-6 transition-colors hover:border-sky-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-brand">
                <h3 className="text-lg font-bold text-brown">{getPostCopy(guide, locale).title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brown/70">{getPostCopy(guide, locale).excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-brand">
                  {copy.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>}
          <nav aria-label={copy.workflow} className={`${showQuoteGuides ? "mt-7 border-t border-brown/10 pt-6" : "mt-6"}`}>
            <p className="font-semibold text-brown">{copy.workflow}</p>
            <ul className="mt-3 grid gap-x-8 gap-y-3 text-sm md:grid-cols-2">
              {productionGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/blog/${guide.slug}`} className="text-sky-brand underline decoration-sky-brand/30 underline-offset-4 hover:decoration-sky-brand">
                    {getPostCopy(guide, locale).title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
