import type { Metadata } from "next";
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
  const socialImage = absoluteUrl(
    image ?? (locale === "sv" ? siteConfig.seo.ogImageSv : siteConfig.seo.ogImage),
  );

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        en: enPath,
        sv: svPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: siteConfig.name,
      locale: openGraphLocales[locale],
      title,
      description,
      images: [
        {
          url: socialImage,
          width: siteConfig.seo.ogImageWidth,
          height: siteConfig.seo.ogImageHeight,
          alt: imageAlt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    robots: { index: true, follow: true },
  };
}

export function pageTitle(locale: Locale, en: string, sv: string): string {
  return locale === "sv" ? sv : en;
}
