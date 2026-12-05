import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { productsPage } from "@/data/pages";
import { getContent, isLocale, locales } from "@/lib/i18n";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { revealDelay } from "@/lib/utils";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: ProductsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = productsPage[locale];

  return buildMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: "products",
  });
}

export default async function ProductsRoute({ params }: ProductsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getContent(locale);
  const copy = productsPage[locale];
  const breadcrumbLabel = locale === "sv" ? "Brödsmulor" : "Breadcrumb";
  const breadcrumbs = [
    { name: locale === "sv" ? "Hem" : "Home", href: `/${locale}` },
    { name: copy.kicker, href: `/${locale}/products` },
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
          <div data-reveal>
            <h2 className="section-title">{copy.gridTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {copy.gridIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
            {t.products.map((product, index) => (
              <div
                key={product.slug}
                data-reveal
                style={revealDelay(index)}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  statusLabel={t.productsSection.statusLabels[product.status]}
                  visitLabel={t.productsSection.visitSite}
                  newTabLabel={t.common.newTab}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div data-reveal>
            <h2 className="section-title">{copy.approachTitle}</h2>
            <span aria-hidden="true" className="gold-rule" />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {copy.approach.map((item, index) => (
              <article
                key={item.title}
                className="card p-6"
                data-reveal
                style={revealDelay(index)}
              >
                <span
                  aria-hidden="true"
                  className="block h-1.5 w-10 rounded-full bg-gold"
                />
                <h3 className="mt-4 font-display text-lg font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
            path: `/${locale}/products`,
            title: copy.metaTitle,
            description: copy.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}
