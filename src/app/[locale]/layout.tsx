import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/siteConfig";
import { getContent, isLocale, locales, type Locale } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "../globals.css";

const inter = localFont({
  src: "../../fonts/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 800",
  preload: true,
});

const manrope = localFont({
  src: "../../fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "500 800",
  preload: true,
});

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
    category: "technology",
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    manifest: "/manifest.webmanifest",
    verification: siteConfig.verification.google
      ? { google: siteConfig.verification.google }
      : undefined,
    robots: siteConfig.indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            "max-image-preview": "none",
            "max-snippet": 0,
            "max-video-preview": 0,
          },
        },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F5FA" },
    { media: "(prefers-color-scheme: dark)", color: "#061A44" },
  ],
};

const themeScript = `
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var stored = window.localStorage.getItem("myfasset-theme");
    var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) root.classList.add("dark");
    root.style.colorScheme = dark ? "dark" : "light";
  } catch (error) {}
})();
`;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale as Locale);

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-page font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          {t.common.skipToContent}
        </a>

        <div className="top-rule" aria-hidden="true">
          <span />
        </div>

        <Header
          locale={locale}
          nav={t.nav}
          cta={t.header.cta}
          phoneLabel={t.header.phoneLabel}
          homeLabel={t.common.home}
          logoAlt={t.common.logoAlt}
          labels={{
            primaryNav: t.common.primaryNav,
            openMenu: t.common.openMenu,
            closeMenu: t.common.closeMenu,
            toggleTheme: t.common.toggleTheme,
            language: t.common.language,
            switchToEn: t.languageSwitch.toEn,
            switchToSv: t.languageSwitch.toSv,
          }}
        />

        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <Footer locale={locale} />
        <ScrollReveal />

        <JsonLd data={[organizationSchema(locale), websiteSchema()]} />
      </body>
    </html>
  );
}
