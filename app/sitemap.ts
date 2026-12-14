import type { MetadataRoute } from "next";
import { docs, Fmt } from "@/ariadocs";
import { shownProjects } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = await docs.getPagePaths();
  const blogsFmts = await Promise.all(
    paths.map(async (it) => {
      const slug = it.split("/").filter(Boolean).join("");
      const fmt = await docs.getFrontmatter<Fmt>({ slug });
      return { ...fmt, slug };
    }),
  );

  const blogSitemaps: MetadataRoute.Sitemap = blogsFmts.map((fmt) => ({
    url: `https://nisabmohd.com/${fmt.slug}`,
    lastModified: new Date(fmt.published),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: "https://nisabmohd.com",
      lastModified: new Date(),
      priority: 1,
    },
    // Each shown app's own page and privacy policy (hidden ones stay out until they launch).
    ...shownProjects()
      .map((p) => p.links.find((l) => l.url?.startsWith("/"))?.url)
      .filter((page): page is string => !!page)
      .flatMap((page) => [
        { url: `https://nisabmohd.com${page}`, lastModified: new Date(), priority: 0.9 },
        { url: `https://nisabmohd.com${page}/privacy`, lastModified: new Date(), priority: 0.5 },
      ]),
    ...blogSitemaps,
  ];
}
