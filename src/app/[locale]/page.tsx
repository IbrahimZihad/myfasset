import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { LocationsPreview } from "@/components/LocationsPreview";
import { Principles } from "@/components/Principles";
import { Process } from "@/components/Process";
import { Products } from "@/components/Products";
import { ServicesPreview } from "@/components/ServicesPreview";
import { Strengths } from "@/components/Strengths";
import { TechStack } from "@/components/TechStack";
import { WhyUs } from "@/components/WhyUs";
import { getContent, isLocale } from "@/lib/i18n";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getContent(locale);

  return buildMetadata({
    locale,
    title: t.meta.title,
    ogTitle: t.meta.ogTitle,
    description: t.meta.description,
    image: t.meta.ogImage,
    imageAlt: t.meta.ogAlt,
    keywords: t.meta.keywords,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return (
    <>
      <Hero locale={locale} />
      <About locale={locale} />
      <ServicesPreview locale={locale} />
      <Strengths locale={locale} />
      <Principles locale={locale} />
      <Products locale={locale} />
      <Process locale={locale} />
      <WhyUs locale={locale} />
      <TechStack locale={locale} />
      <LocationsPreview locale={locale} />
      <Contact locale={locale} />
      <JsonLd
        data={webPageSchema({
          locale,
          path: `/${locale}`,
          title: t.meta.title,
          description: t.meta.description,
        })}
      />
    </>
  );
}
