import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';
import { procurementServices } from '@/data/procurement';
import { ArrowRight } from 'lucide-react';

export default function ProcurementRoutes({ locale }: { locale: string }) {
  const language = locale === 'zh' ? 'zh' : 'en';

  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="procurement-routes-heading">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brown-light">
            {language === 'zh' ? '按采购需求选择' : 'Choose by purchasing need'}
          </p>
          <h2 id="procurement-routes-heading" className="mt-3 text-2xl font-bold text-brown md:text-3xl">
            {language === 'zh' ? '为你的毛绒项目找到合适的生产服务' : 'Find the Right Manufacturing Service for Your Plush Project'}
          </h2>
          <p className="mt-4 leading-relaxed text-brown-light">
            {language === 'zh'
              ? '先区分产品开发、角色还原、活动交付与私贴牌补货，再确认每款尺寸、起订量及采购资料。'
              : 'Start with product development, character detail, an event deadline or a private-label range. Then confirm the size, MOQ and brief for each design.'}
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {procurementServices.map((service) => (
            <article key={service.path} className="rounded-2xl border border-brown/10 bg-bg-warm p-6">
              <h3 className="text-xl font-bold text-brown">
                <Link href={service.path} className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
                  {service.title[language]}
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brown-light">{service.summary[language]}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
