import type { MetadataRoute } from "next";
import { getLocations } from "@/data/locations";
import { getServices } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { locales } from "@/lib/types";

const indexRoutes = [
  { path: "", priority: 1 },
  { path: "services", priority: 0.9 },
  { path: "products", priority: 0.8 },
  { path: "locations", priority: 0.9 },
  { path: "about", priority: 0.7 },
  { path: "contact", priority: 0.7 },
];

function routePaths() {
  const serviceRoutes = getServices("en").map((service) => ({
    path: `services/${service.slug}`,
    priority: 0.8,
  }));
  const locationRoutes = getLocations("en").map((location) => ({
    path: `locations/${location.slug}`,
    priority: 0.8,
  }));

  return [...indexRoutes, ...serviceRoutes, ...locationRoutes];
}

function routeUrl(locale: string, path: string) {
  return `${siteConfig.url}/${locale}${path ? `/${path}` : ""}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.flatMap((locale) =>
    routePaths().map((route) => ({
      url: routeUrl(locale, route.path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route.priority,
      alternates: {
        languages: {
          en: routeUrl("en", route.path),
          sv: routeUrl("sv", route.path),
          "x-default": routeUrl("sv", route.path),
        },
      },
    })),
  );
}
