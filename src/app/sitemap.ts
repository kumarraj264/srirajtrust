import type { MetadataRoute } from "next";
import { HOSPITAL_INFO } from "@/data/hospital";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = HOSPITAL_INFO.domain;
  const routes = [
    "",
    "/about-us",
    "/specialties",
    "/doctors",
    "/nursing-paramedical",
    "/faculty",
    "/book-appointment",
    "/health-insurance-policy",
    "/gallery",
    "/career",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/book-appointment" ? 0.9 : 0.8,
  }));
}
