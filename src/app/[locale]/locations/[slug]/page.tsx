import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  getLocation,
  getLocations,
  locationPageCopy,
} from "@/data/locations";
import { getServices } from "@/data/services";
import { getContent, isLocale, locales, type Locale } from "@/lib/i18n";
import {
  breadcrumbSchema,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { revealDelay } from "@/lib/utils";

interface LocationPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = Array.from(
    new Set(locales.flatMap((locale) => getLocations(locale).map((l) => l.slug))),
  );
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const location = getLocation(locale, slug);
  if (!location) return {};

  return buildMetadata({
    locale,
    title: location.metaTitle,
    description: location.metaDescription,
    path: `locations/${slug}`,
  });
}

export default async function LocationRoute({ params }: LocationPageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const location = getLocation(locale, slug);
  if (!location) notFound();

  const t = getContent(locale);
  const copy = locationPageCopy[locale];
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const path = `/${locale}/locations/${slug}`;
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.breadcrumbLocations, href: `/${locale}/locations` },
    { name: location.city, href: path },
  ];
  const serviceBySlug = new Map(
    getServices(locale).map((service) => [service.slug, service]),
  );
  const locationServices = location.services
    .map((serviceSlug) => serviceBySlug.get(serviceSlug))
    .filter((service): service is NonNullable<typeof service> =>
      Boolean(service),
    );

  const withCity = (value: string) => value.replaceAll("{city}", location.city);

  return (
    <>
      <PageHero
        kicker={location.kicker}
        title={location.title}
        intro={location.intro}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={breadcrumbLabel}
        primary={{
          label: copy.ctaButton,
          href: `/${locale}/contact`,
        }}
        secondary={{
          label: copy.backToLocations,
          href: `/${locale}/locations`,
        }}
      />

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <h2 className="section-title">{withCity(copy.overviewTitle)}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink sm:text-lg">
              {location.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {location.highlights.map((highlight, index) => (
              <article
                key={highlight.title}
                className="card relative overflow-hidden p-5 sm:p-6"
                data-reveal
                style={revealDelay(index)}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gold"
                />
                <h3 className="font-display text-lg font-bold text-heading">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div data-reveal>
            <h2 className="section-title">{withCity(copy.servicesTitle)}</h2>
            <span aria-hidden="true" className="gold-rule" />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {locationServices.map((service, index) => (
              <Link
                key={service.slug}
                href={`/${locale}/services/${service.slug}`}
                className="card group p-5 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10 sm:p-6"
                data-reveal
                style={revealDelay(index)}
              >
                <h3 className="font-display text-lg font-bold text-heading">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.intro}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink">
                  {t.servicesSection.cta}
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

      <Faq
        id="location-faq"
        kicker={copy.locationLabel}
        title={copy.faqTitle}
        items={location.faqs}
      />

      <CtaBand
        title={withCity(copy.ctaTitle)}
        text={withCity(copy.ctaText)}
        buttonLabel={copy.ctaButton}
        href={`/${locale}/contact`}
      />

      <JsonLd
        data={[
          webPageSchema({
            locale,
            path,
            title: location.metaTitle,
            description: location.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
          serviceSchema({
            locale,
            name: withCity(
              locale === "sv"
                ? "Mjukvaruutveckling i {city}"
                : "Software development in {city}",
            ),
            description: location.metaDescription,
            path,
            areaServed: location.city,
          }),
        ]}
      />
    </>
  );
}
