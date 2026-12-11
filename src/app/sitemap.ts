import type { MetadataRoute } from "next";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/contact", ...doctors.map((d) => `/doctors/${d.slug}`), ...departments.map((d) => `/departments/${d.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
