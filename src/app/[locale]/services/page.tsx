import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { serviceIndex, getServices } from "@/data/services";
import { getContent, isLocale, locales } from "@/lib/i18n";
import {
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = serviceIndex[locale];

  return buildMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: "services",
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = serviceIndex[locale];
  const t = getContent(locale);
  const services = getServices(locale);
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.kicker, href: `/${locale}/services` },
  ];

  return (
    <>
      <PageHero
        kicker={copy.kicker}
        title={copy.title}
        intro={copy.intro}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={breadcrumbLabel}
        primary={{
          label: locale === "sv" ? "Boka ett samtal" : "Book a consultation",
          href: `/${locale}/contact`,
        }}
        secondary={{
          label: locale === "sv" ? "Se våra produkter" : "See our products",
          href: `/${locale}/products`,
        }}
      />

      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/${locale}/services/${service.slug}`}
                className="card group flex h-full flex-col p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="block h-1.5 w-10 rounded-full bg-gold"
                />
                <h2 className="mt-5 font-display text-2xl font-bold text-heading">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {service.intro}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gold-ink">
                  {copy.cardCta}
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

      <CtaBand
        title={t.contact.title}
        text={t.contact.intro}
        buttonLabel={t.header.cta}
        href={`/${locale}/contact`}
      />

      <JsonLd
        data={[
          webPageSchema({
            locale,
            path: `/${locale}/services`,
            title: copy.metaTitle,
            description: copy.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}
