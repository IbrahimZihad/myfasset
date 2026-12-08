import type { MetadataRoute } from "next";
import { getLocations } from "@/data/locations";
import { getServices } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { locales, type Locale } from "@/lib/types";

const indexRoutes = [
  { key: "home", path: "", priority: 1 },
  { key: "services", path: "services", priority: 0.9 },
  { key: "products", path: "products", priority: 0.8 },
  { key: "locations", path: "locations", priority: 0.9 },
  { key: "about", path: "about", priority: 0.7 },
  { key: "contact", path: "contact", priority: 0.7 },
];

interface SitemapRoute {
  key: string;
  path: string;
  priority: number;
}

function routePaths(locale: Locale): SitemapRoute[] {
  const serviceRoutes = getServices(locale).map((service) => ({
    key: `service:${service.slug}`,
    path: `services/${service.slug}`,
    priority: 0.8,
  }));
  const locationRoutes = getLocations(locale).map((location) => ({
    key: `location:${location.slug}`,
    path: `locations/${location.slug}`,
    priority: 0.8,
  }));

  return [...indexRoutes, ...serviceRoutes, ...locationRoutes];
}

function routeUrl(locale: Locale, path: string) {
  return `${siteConfig.url}/${locale}${path ? `/${path}` : ""}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routesByLocale: Record<Locale, SitemapRoute[]> = {
    en: routePaths("en"),
    sv: routePaths("sv"),
  };

  return locales.flatMap((locale) =>
    routesByLocale[locale].map((route) => {
      const languages: Record<string, string> = {};

      for (const alternateLocale of locales) {
        const alternateRoute = routesByLocale[alternateLocale].find(
          (candidate) => candidate.key === route.key,
        );
        if (alternateRoute) {
          languages[alternateLocale] = routeUrl(
            alternateLocale,
            alternateRoute.path,
          );
        }
      }

      languages["x-default"] =
        languages.sv ?? languages.en ?? routeUrl(locale, route.path);

      return {
        url: routeUrl(locale, route.path),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: route.priority,
        alternates: { languages },
      };
    }),
  );
}
