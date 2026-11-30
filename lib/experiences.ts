import type { FacilityImage } from "./facilities";

export interface ExperienceGroup {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
}

export interface Experience {
  slug: string;
  name: string;
  groupSlug: string;
  eyebrow: string;
  description: string;
  image: FacilityImage;
}

function aktivitas(file: string): string {
  return encodeURI(`/Aktivitas/${file}`);
}

export const experienceGroups: ExperienceGroup[] = [
  {
    slug: "discover-north-bali",
    name: "Discover North Bali",
    eyebrow: "01 / Explore",
    description:
      "Venture beyond the resort into the verdant landscapes, sacred places and coastal communities that give North Bali its distinctive character.",
  },
  {
    slug: "living-traditions",
    name: "Living Traditions",
    eyebrow: "02 / Connect",
    description:
      "Meet the people behind North Bali's enduring crafts and discover the knowledge carried from one generation to the next.",
  },
  {
    slug: "spiritual-journeys",
    name: "Spiritual Journeys",
    eyebrow: "03 / Reflect",
    description:
      "Encounter Bali's spiritual heritage with an open heart and respect for the customs that give these traditions meaning.",
  },
  {
    slug: "wellness-renewal",
    name: "Wellness & Renewal",
    eyebrow: "04 / Restore",
    description:
      "Make space for stillness, mindful movement and personal well-being in the peaceful surroundings of L'escapade.",
  },
];

export const experiences: Experience[] = [
  {
    slug: "waterfall-journeys",
    name: "Waterfall Journeys",
    groupSlug: "discover-north-bali",
    eyebrow: "01 / Discover North Bali",
    description:
      "Follow the quieter trails of North Bali to waterfalls framed by tropical greenery. Take time to appreciate the natural beauty of the island, with each journey arranged around your interests and preferred pace.",
    image: {
      src: aktivitas("Waterfall.jpg"),
      alt: "A tall waterfall framed by dense tropical greenery in North Bali",
    },
  },
  {
    slug: "temple-cultural-journeys",
    name: "Temple & Cultural Journeys",
    groupSlug: "discover-north-bali",
    eyebrow: "02 / Discover North Bali",
    description:
      "Discover the spiritual and cultural heritage of North Bali through its temples, villages and local landmarks. Thoughtfully arranged visits offer a closer appreciation of the island's traditions, with respect for local customs.",
    image: {
      src: aktivitas("Temple.jpeg"),
      alt: "The carved stone gateway of a Balinese temple",
    },
  },
  {
    slug: "traditional-fishing",
    name: "Traditional Fishing",
    groupSlug: "discover-north-bali",
    eyebrow: "03 / Discover North Bali",
    description:
      "Experience the coastal way of life alongside local fishermen. Discover traditional fishing practices and the intimate relationship between the communities of North Bali and the sea, subject to suitable weather and sea conditions.",
    image: {
      src: aktivitas("Traditional Fisherman.jpg"),
      alt: "Fishermen launching a traditional outrigger boat into the sea",
    },
  },
  {
    slug: "traditional-salt-making",
    name: "Traditional Salt Making",
    groupSlug: "living-traditions",
    eyebrow: "01 / Living Traditions",
    description:
      "Discover the age-old art of sea salt making and the skill behind this treasured coastal craft. An encounter with local salt makers offers insight into a tradition shaped by the sea, the sun and generations of knowledge.",
    image: {
      src: aktivitas("Salt making.jpg"),
      alt: "A farmer tending the fields of North Bali",
    },
  },
  {
    slug: "lontar-sugar-making",
    name: "Lontar Sugar Making",
    groupSlug: "living-traditions",
    eyebrow: "02 / Living Traditions",
    description:
      "Discover how the sap of the lontar palm is transformed into traditional sugar. Meet local artisans and gain a deeper appreciation of a time-honoured practice rooted in the everyday life of North Bali.",
    image: {
      src: aktivitas("Lontar sugar making.jpg"),
      alt: "A local artisan preparing traditional lontar palm sugar",
    },
  },
  {
    slug: "sacred-water-blessing",
    name: "Sacred Water Blessing",
    groupSlug: "spiritual-journeys",
    eyebrow: "01 / Spiritual Journeys",
    description:
      "Take part in a traditional Balinese water purification blessing, an opportunity for quiet reflection and cultural understanding. The experience is arranged with sensitivity to local customs and the sacred nature of the ceremony.",
    image: {
      src: aktivitas("waterblessing.jpg"),
      alt: "A Balinese priest leading a water blessing ceremony",
    },
  },
  {
    slug: "yoga-mindful-movement",
    name: "Yoga & Mindful Movement",
    groupSlug: "wellness-renewal",
    eyebrow: "01 / Wellness & Renewal",
    description:
      "Reconnect with your own rhythm in our 106 m² covered yoga shala, or greet the morning sun with Surya Namaskar on the outdoor lawn. Discover a peaceful setting for mindful movement and moments of quiet reflection.",
    image: {
      src: aktivitas("Yoga outdoor.jpg"),
      alt: "Guests practising yoga on mats on the outdoor lawn",
    },
  },
  {
    slug: "spa-rituals",
    name: "Spa & Rituals",
    groupSlug: "wellness-renewal",
    eyebrow: "02 / Wellness & Renewal",
    description:
      "Retreat to our intimate 51 m² spa, where timber, bamboo and terrazzo create an atmosphere of understated elegance. With two treatment beds, the spa offers a tranquil setting in which to slow down and enjoy restorative moments.",
    image: {
      src: aktivitas("Spa.jpg"),
      alt: "A relaxing massage treatment at the resort spa",
    },
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((experience) => experience.slug === slug);
}

export function getExperiencesByGroup(groupSlug: string): Experience[] {
  return experiences.filter((experience) => experience.groupSlug === groupSlug);
}

export function getExperienceGroup(groupSlug: string): ExperienceGroup | undefined {
  return experienceGroups.find((group) => group.slug === groupSlug);
}

export function getExperienceAdjacent(slug: string) {
  const index = experiences.findIndex((experience) => experience.slug === slug);

  if (index === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: experiences[(index - 1 + experiences.length) % experiences.length],
    next: experiences[(index + 1) % experiences.length],
  };
}
