import type { MetadataRoute } from "next";
import { PORTFOLIO_LOTS } from "@/data/brand";
import { JOURNAL_POSTS } from "@/data/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-12-30");

  const corePages: MetadataRoute.Sitemap = [
    {
      url: "https://6thocoffee.com/",
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://6thocoffee.com/si-quan-ca-phe/",
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://6thocoffee.com/nhat-ky-nong-trai/",
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const productPages: MetadataRoute.Sitemap = PORTFOLIO_LOTS.map((lot) => ({
    url: `https://6thocoffee.com/san-pham/${lot.id}/`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const journalPages: MetadataRoute.Sitemap = JOURNAL_POSTS.map((post) => ({
    url: `https://6thocoffee.com/nhat-ky-nong-trai/${post.slug}/`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...corePages, ...productPages, ...journalPages];
}
