import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';
import { cases } from '@/data/cases';
import { getProcurementService, procurementServices, type ProcurementPath } from '@/data/procurement';

export default function ProcurementBrief({ locale, path }: { locale: string; path: ProcurementPath }) {
  const language = locale === 'zh' ? 'zh' : 'en';
  const service = getProcurementService(path);
  const relatedCases = cases.filter((item) => service.caseSlugs.some((slug) => slug === item.slug));

  return (
    <section className="bg-bg-sky py-14 md:py-20" aria-labelledby="procurement-brief-heading">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 id="procurement-brief-heading" className="text-2xl font-bold text-brown md:text-3xl">
              {language === 'zh' ? '询价前需要准备哪些资料？' : 'What Should You Prepare for a Quote?'}
            </h2>
            <ol className="mt-6 list-decimal space-y-4 pl-5 text-brown-light">
              {service.brief.map((item) => <li key={item.en} className="pl-2 leading-relaxed">{item[language]}</li>)}
            </ol>
            <p className="mt-6">
              <Link href="/rfq-template" className="font-semibold text-brown underline underline-offset-4">
                {language === 'zh' ? '使用毛绒项目 RFQ 询价模板' : 'Use the plush project RFQ template'}
              </Link>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <h3 className="text-xl font-bold text-brown">{language === 'zh' ? '量产前的确认重点' : 'What to Confirm Before Production'}</h3>
            <p className="mt-3 leading-relaxed text-brown-light">{service.review[language]}</p>
            <h3 className="mt-6 font-bold text-brown">{language === 'zh' ? '相关项目资料' : 'Related Project Guides'}</h3>
            <ul className="mt-3 space-y-3">
              {relatedCases.map((item) => (
                <li key={item.slug}>
                  <Link href={`/cases/${item.slug}`} className="text-brown underline underline-offset-4">
                    {language === 'zh' ? item.titleZh : item.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-brown-light">
              {language === 'zh' ? '具体报价、排期及可提供的项目资料，以需求审核后的确认结果为准。' : 'Confirm pricing, scheduling and available project documentation after your brief has been reviewed.'}
            </p>
          </div>
        </div>
        <nav aria-label={language === 'zh' ? '其他毛绒生产服务' : 'Related plush manufacturing services'} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-brown/10 pt-6">
          {procurementServices.filter((item) => item.path !== path).map((item) => (
            <Link key={item.path} href={item.path} className="text-sm font-semibold text-brown underline underline-offset-4">{item.title[language]}</Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
