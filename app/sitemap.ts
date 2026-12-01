import type { MetadataRoute } from "next";
import { facilities } from "@/lib/facilities";
import { experiences } from "@/lib/experiences";
import { rooms } from "@/lib/rooms";

const baseUrl = "https://lescapaderesort.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    "/",
    "/about",
    "/booking",
    "/facilities",
    "/experiences",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  const facilityPages: MetadataRoute.Sitemap = facilities.map((facility) => ({
    url: `${baseUrl}/facilities/${facility.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const experiencePages: MetadataRoute.Sitemap = experiences.map(
    (experience) => ({
      url: `${baseUrl}/experiences/${experience.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const roomPages: MetadataRoute.Sitemap = rooms.map((room) => ({
    url: `${baseUrl}/booking/${room.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...facilityPages, ...experiencePages, ...roomPages];
}
