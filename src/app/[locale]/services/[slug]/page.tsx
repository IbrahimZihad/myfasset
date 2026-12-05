import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  getService,
  getServices,
  servicePageCopy,
} from "@/data/services";
import { getContent, isLocale, locales, type Locale } from "@/lib/i18n";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = Array.from(
    new Set(locales.flatMap((locale) => getServices(locale).map((s) => s.slug))),
  );
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const service = getService(locale, slug);
  if (!service) return {};

  return buildMetadata({
    locale,
    title: service.metaTitle,
    description: service.metaDescription,
    path: `services/${slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const service = getService(locale, slug);
  if (!service) notFound();

  const t = getContent(locale);
  const copy = servicePageCopy[locale];
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const path = `/${locale}/services/${slug}`;
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.breadcrumbServices, href: `/${locale}/services` },
    { name: service.name, href: path },
  ];
  const related = service.related
    .map((relatedSlug) => getService(locale, relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHero
        kicker={service.kicker}
        title={service.title}
        intro={service.intro}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={breadcrumbLabel}
        primary={{
          label: copy.ctaButton,
          href: `/${locale}/contact`,
        }}
        secondary={{
          label: copy.backToServices,
          href: `/${locale}/services`,
        }}
      />

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <h2 className="section-title">{copy.overviewTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink sm:text-lg">
              {service.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="card p-6 sm:p-8" data-reveal>
            <h2 className="font-display text-xl font-bold text-heading">
              {copy.deliverablesTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
                  <span
                    aria-hidden="true"
                    className="mt-2 block h-1.5 w-1.5 shrink-0 bg-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div data-reveal>
            <h2 className="section-title">{copy.outcomesTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.outcomes.map((outcome) => (
              <article key={outcome.title} className="card p-6" data-reveal>
                <span aria-hidden="true" className="block h-1.5 w-10 rounded-full bg-gold" />
                <h3 className="mt-4 font-display text-lg font-bold text-heading">
                  {outcome.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {outcome.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq
        id="service-faq"
        kicker={copy.serviceLabel}
        title={copy.faqTitle}
        items={service.faqs}
      />

      {related.length > 0 ? (
        <section className="section-pad">
          <div className="container-page">
            <h2 className="section-title">{copy.relatedTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}/services/${item.slug}`}
                  className="card group p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10"
                >
                  <h3 className="font-display text-lg font-bold text-heading">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.intro}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink">
                    {copy.overviewTitle}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title={copy.ctaTitle}
        text={copy.ctaText}
        buttonLabel={copy.ctaButton}
        href={`/${locale}/contact`}
      />

      <JsonLd
        data={[
          webPageSchema({
            locale,
            path,
            title: service.metaTitle,
            description: service.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
          serviceSchema({
            locale,
            name: service.name,
            description: service.metaDescription,
            path,
          }),
          faqSchema(service.faqs),
        ]}
      />
    </>
  );
}
