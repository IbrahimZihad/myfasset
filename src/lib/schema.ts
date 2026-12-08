import { getSameAsProfiles, siteConfig } from "@/data/siteConfig";
import type { Locale } from "@/lib/types";
import { absoluteUrl } from "@/lib/seo";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

const knowsAbout = [
  "SaaS development",
  "Web application development",
  "Mobile app development",
  "Custom software development",
  "Cloud software",
  "Product design",
];

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.alternateName,
    description:
      locale === "sv"
        ? "MYFASSET är ett svenskt mjukvaruföretag i Halmstad som bygger SaaS-plattformar, webbapplikationer och mobilappar."
        : "MYFASSET is a Swedish software company in Halmstad building SaaS platforms, web applications and mobile apps.",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Organisationsnummer",
      value: siteConfig.organisationNumber,
    },
    taxID: "559314-7407",
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logo),
      width: siteConfig.logoWidth,
      height: siteConfig.logoHeight,
    },
    image: absoluteUrl(siteConfig.seo.ogImage),
    email: siteConfig.email,
    telephone: "+46700079377",
    foundingDate: siteConfig.founded,
    slogan:
      locale === "sv"
        ? "Mjukvara som levererar. Produkter som håller."
        : "Software that ships. Products that last.",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    areaServed: [
      ...siteConfig.areaServed
        .filter((name) => name !== "Sweden")
        .map((name) => ({
          "@type": "City",
          name,
        })),
      {
        "@type": "Country",
        name: "Sweden",
      },
    ],
    sameAs: getSameAsProfiles(),
    knowsAbout,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      telephone: siteConfig.phone.display,
      availableLanguage: ["English", "Swedish"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: ["en", "sv"],
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function webPageSchema({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale === "sv" ? "sv-SE" : "en-US",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function serviceSchema({
  locale,
  name,
  description,
  path,
  areaServed,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    inLanguage: locale === "sv" ? "sv-SE" : "en-US",
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: areaServed
      ? { "@type": "City", name: areaServed }
      : { "@type": "Country", name: "Sweden" },
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
