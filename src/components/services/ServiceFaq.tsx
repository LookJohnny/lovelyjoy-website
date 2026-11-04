import Container from '@/components/ui/Container';

export default function ServiceFaq({ isZh, faqs }: { isZh: boolean; faqs: { q: string; a: string }[] }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="service-faq-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 id="service-faq-heading" className="text-2xl font-bold text-brown md:text-3xl">{isZh ? '采购常见问题' : 'Buyer Questions'}</h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-brown/10 pb-6">
                <dt className="font-semibold text-brown">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-brown-light">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
