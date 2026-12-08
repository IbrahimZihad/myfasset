import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { getContent } from "@/lib/i18n";

export default function manifest(): MetadataRoute.Manifest {
  const swedishContent = getContent("sv");

  return {
    name: `${siteConfig.name} — ${siteConfig.legalName}`,
    short_name: siteConfig.name,
    description: swedishContent.meta.description,
    start_url: "/sv",
    scope: "/",
    display: "standalone",
    background_color: "#F3F5FA",
    theme_color: "#0A2A66",
    lang: "sv",
    icons: [
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
