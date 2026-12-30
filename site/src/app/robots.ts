import type { MetadataRoute } from "next";
import { negocio } from "@/content/negocio";

// Buscadores e IA pueden leer todo el sitio.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${negocio.url}/sitemap.xml` };
}
