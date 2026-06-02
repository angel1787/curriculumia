import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://curriculumia.online";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/generador-cv`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/carta-presentacion`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/cv-ats`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/perfil-linkedin`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
