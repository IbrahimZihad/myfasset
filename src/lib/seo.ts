import type { Metadata } from "next";
import { content } from "@/data/content";
import { siteConfig } from "@/data/siteConfig";
import type { Locale } from "@/lib/types";

export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  sv: "sv_SE",
};

export const htmlLang: Record<Locale, string> = {
  en: "en",
  sv: "sv",
};

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return siteConfig.url;
  return `${siteConfig.url}${normalized}`;
}

export function localizedPath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

interface BuildMetadataInput {
  locale: Locale;
  title: string;
  ogTitle?: string;
  description: string;
  /** Route without the locale prefix, e.g. "services/saas-development". */
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  keywords?: string[];
}

export function buildMetadata({
  locale,
  title,
  ogTitle = title,
  description,
  path = "",
  image,
  imageAlt,
  type = "website",
  keywords,
}: BuildMetadataInput): Metadata {
  const localized = localizedPath(locale, path);
  const canonical = absoluteUrl(localized);
  const enPath = absoluteUrl(localizedPath("en", path));
  const svPath = absoluteUrl(localizedPath("sv", path));
  const localeMeta = content[locale].meta;
  const socialImage = absoluteUrl(image ?? localeMeta.ogImage);

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    keywords: keywords ?? localeMeta.keywords,
    alternates: {
      canonical,
      languages: {
        en: enPath,
        sv: svPath,
        "x-default": svPath,
      },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: siteConfig.name,
      locale: openGraphLocales[locale],
      title: ogTitle,
      description,
      images: [
        {
          url: socialImage,
          width: siteConfig.seo.ogImageWidth,
          height: siteConfig.seo.ogImageHeight,
          alt: imageAlt ?? localeMeta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [socialImage],
    },
    robots: { index: true, follow: true },
  };
}

export function pageTitle(locale: Locale, en: string, sv: string): string {
  return locale === "sv" ? sv : en;
}
