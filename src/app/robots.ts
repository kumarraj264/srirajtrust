import type { MetadataRoute } from "next";
import { HOSPITAL_INFO } from "@/data/hospital";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${HOSPITAL_INFO.domain}/sitemap.xml`,
  };
}
