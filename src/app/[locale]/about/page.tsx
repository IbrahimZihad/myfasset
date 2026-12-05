import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Principles } from "@/components/Principles";
import { aboutPage } from "@/data/pages";
import { siteConfig } from "@/data/siteConfig";
import { getContent, isLocale, locales } from "@/lib/i18n";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { revealDelay } from "@/lib/utils";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = aboutPage[locale];

  return buildMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: "about",
  });
}

export default async function AboutRoute({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getContent(locale);
  const copy = aboutPage[locale];
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.kicker, href: `/${locale}/about` },
  ];
  const facts = [
    { label: copy.factLabels.legalName, value: siteConfig.legalName },
    { label: copy.factLabels.orgNumber, value: siteConfig.organisationNumber },
    { label: copy.factLabels.founded, value: copy.factValues.founded },
    {
      label: copy.factLabels.basedIn,
      value: `${siteConfig.address.city}, ${t.contact.addressCountry}`,
    },
    { label: copy.factLabels.focus, value: copy.factValues.focus },
    { label: copy.factLabels.languages, value: copy.factValues.languages },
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
          label: locale === "sv" ? "Se våra tjänster" : "Explore our services",
          href: `/${locale}/services`,
        }}
      />

      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div
              className="space-y-5 text-base leading-relaxed text-ink sm:text-lg"
              data-reveal
            >
              {t.about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside
              className="card relative overflow-hidden p-6 sm:p-8"
              data-reveal
              style={revealDelay(1)}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-gold"
              />
              <p className="kicker">{t.about.missionLabel}</p>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-heading">
                {t.about.mission}
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {t.about.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl font-extrabold text-heading">
                      {stat.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-snug text-muted">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <h2 className="section-title">{copy.factsTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                >
                  <dt className="text-sm font-semibold text-heading">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-muted">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal style={revealDelay(1)}>
            <h2 className="section-title">{copy.focusTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <ul className="mt-8 space-y-4">
              {copy.focus.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-base leading-relaxed text-ink sm:text-lg"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 block h-1.5 w-1.5 shrink-0 bg-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Principles locale={locale} />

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
            path: `/${locale}/about`,
            title: copy.metaTitle,
            description: copy.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}
