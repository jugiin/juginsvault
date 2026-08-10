import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://juginsvault.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://links.juginsvault.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://shop.juginsvault.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }
    // add mc.juginsvault.com, songs.juginsvault.com here later
  ];
}