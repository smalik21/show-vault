import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/movies/", "/tv-shows/", "/people/"],
    },
  };
}
