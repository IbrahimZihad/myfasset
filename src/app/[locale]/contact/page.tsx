import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { contactPage } from "@/data/pages";
import { siteConfig } from "@/data/siteConfig";
import { getContent, isLocale, locales } from "@/lib/i18n";
import {
  breadcrumbSchema,
  faqSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { revealDelay } from "@/lib/utils";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = contactPage[locale];

  return buildMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: "contact",
  });
}

export default async function ContactRoute({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getContent(locale);
  const copy = contactPage[locale];
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.kicker, href: `/${locale}/contact` },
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
          label: siteConfig.email,
          href: `mailto:${siteConfig.email}`,
        }}
        secondary={{
          label: siteConfig.phone.display,
          href: `tel:${siteConfig.phone.href}`,
        }}
      />

      <Contact
        locale={locale}
        showHeading={false}
        formHeadingLevel={2}
      />

      <section className="section-pad pt-0">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <article className="card p-6 sm:p-8" data-reveal>
            <h2 className="font-display text-xl font-bold text-heading">
              {copy.directTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {copy.directText}
            </p>
            <address className="mt-6 space-y-2 text-sm not-italic">
              <a
                className="block font-semibold text-gold-ink underline decoration-gold/40 underline-offset-4 hover:decoration-gold-ink"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
              <a
                className="block font-semibold text-gold-ink underline decoration-gold/40 underline-offset-4 hover:decoration-gold-ink"
                href={`tel:${siteConfig.phone.href}`}
              >
                {siteConfig.phone.display}
              </a>
              <span className="block text-muted">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city},{" "}
                {t.contact.addressCountry}
              </span>
            </address>
          </article>

          <article
            className="card relative overflow-hidden p-6 sm:p-8"
            data-reveal
            style={revealDelay(1)}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-gold"
            />
            <h2 className="font-display text-xl font-bold text-heading">
              {copy.responseTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {copy.responseText}
            </p>
          </article>
        </div>
      </section>

      <Faq
        id="contact-faq"
        kicker={copy.kicker}
        title={copy.faqTitle}
        items={copy.faqs}
      />

      <JsonLd
        data={[
          webPageSchema({
            locale,
            path: `/${locale}/contact`,
            title: copy.metaTitle,
            description: copy.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
          faqSchema(copy.faqs),
        ]}
      />
    </>
  );
}
