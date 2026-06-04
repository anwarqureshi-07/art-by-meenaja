import { MetadataRoute } from "next";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://artbymeenaja.com";

  // Static pages
  const staticRoutes = ["", "/about", "/contact", "/paintings"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  try {
    const supabase = await createClient();
    const { data: paintings } = await supabase
      .from("paintings")
      .select("slug, updated_at")
      .in("status", ["published", "reserved", "collected"]);

    if (paintings) {
      const paintingRoutes = paintings.map((painting) => ({
        url: `${siteUrl}/paintings/${painting.slug}`,
        lastModified: new Date(painting.updated_at),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
      return [...staticRoutes, ...paintingRoutes];
    }
  } catch (error) {
    console.error("Dynamic sitemap generation failed:", error);
  }

  return staticRoutes;
}
