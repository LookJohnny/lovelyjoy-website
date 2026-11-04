import { getGeoProfile, GEO_UPDATED } from '@/data/geo-profile';
import { ORG_ID, SITE } from '@/lib/seo';
import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';

export default function CompanyProfile({ locale }: { locale: string }) {
  const profile = getGeoProfile(locale);
  const zh = locale === 'zh';
  const url = `${SITE.url}/${locale}/about`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'AboutPage', '@id': `${url}#webpage`, url, name: profile.title, description: profile.summary, about: { '@id': ORG_ID }, dateModified: GEO_UPDATED },
      { '@type': 'FAQPage', mainEntity: profile.questions.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) },
    ],
  };

  return (
    <section id="company-profile" className="scroll-mt-24 bg-bg-sky py-14 md:py-20" aria-labelledby="company-profile-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')}} />
      <Container>
        <div className="mx-auto max-w-4xl">
          <h2 id="company-profile-heading" className="text-2xl font-bold text-brown md:text-3xl">{profile.title}</h2>
          <p className="mt-3 text-sm text-brown/70">{zh ? '内容更新：' : 'Content updated: '}<time dateTime={GEO_UPDATED}>{GEO_UPDATED}</time></p>
          <p className="mt-5 leading-relaxed text-brown">{profile.summary}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {profile.facts.map(fact => (
              <div key={fact.label} className="min-w-0 rounded-xl bg-white p-5">
                <dt className="text-sm text-brown/70">{fact.label}</dt>
                <dd className="mt-2 break-words font-semibold text-brown">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-brown/80">{profile.scope}</p>
          <h3 className="mt-10 text-xl font-bold text-brown">{zh ? '采购前的关键问题' : 'Questions Before You Source'}</h3>
          <dl className="mt-6 space-y-6">
            {profile.questions.map(question => (
              <div id={`sourcing-${question.id}`} key={question.id} className="scroll-mt-24 border-b border-brown/10 pb-6">
                <dt className="font-semibold text-brown">{question.q}</dt>
                <dd className="mt-2 leading-relaxed text-brown-light">{question.a}</dd>
                <dd className="mt-2"><Link href={question.path} className="text-sm font-semibold text-brown underline underline-offset-4">{question.link}</Link></dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
