import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/gully-labs",
        "/drip-club",
        "/pitches/",
        "/print-dossier",
        "/internal/",
        "/api/",
      ],
    },
    sitemap: "https://shrutishinde.com/sitemap.xml",
  };
}
