export interface FacilityImage {
  src: string;
  alt: string;
}

export interface Facility {
  slug: string;
  name: string;
  listName: string;
  jumpLabel: string;
  category: string;
  eyebrow: string;
  tagline: string;
  cardDescription: string;
  description: string;
  specs: string[];
  images: FacilityImage[];
}

export const facilities: Facility[] = [
  {
    slug: "restaurant",
    name: "The Tamarind Restaurant & Bar",
    listName: "The Tamarind Restaurant",
    jumpLabel: "Restaurant",
    category: "Dine",
    eyebrow: "01 / Dine",
    tagline: "A table among the gardens.",
    cardDescription: "Garden-view dining, from morning to evening.",
    description:
      "A garden-view dining setting where the lush landscape forms the backdrop to every meal. From leisurely breakfasts and relaxed lunches to intimate dinners, The Tamarind offers a considered dining experience at the gentle pace of North Bali. Light bites are available between meal services.",
    specs: ["Garden view", "Seats up to 100 guests"],
    images: [
      {
        src: "/facility/Restourant-1.png",
        alt: "The open-air dining room at The Tamarind Restaurant & Bar",
      },
      {
        src: "/facility/Restouran-2.webp",
        alt: "A breakfast table overlooking the gardens at The Tamarind",
      },
      {
        src: "/facility/Restourant-3-food.webp",
        alt: "A freshly prepared dish at The Tamarind",
      },
      {
        src: "/facility/Restourant-4.webp",
        alt: "A garden-view table setting at The Tamarind",
      },
    ],
  },
  {
    slug: "bar",
    name: "The Bar at The Tamarind",
    listName: "The Tamarind Bar",
    jumpLabel: "Bar",
    category: "Unwind",
    eyebrow: "02 / Unwind",
    tagline: "A drink, a moment, a view.",
    cardDescription: "Open-air refreshments beside the pool.",
    description:
      "Set beside our main swimming pool, The Tamarind's open-air bar invites guests to linger over a refreshing drink, surrounded by the quiet beauty of the gardens. Discover our locally inspired signature creations alongside a selection of alcoholic and non-alcoholic refreshments.",
    specs: ["Open-air setting", "Poolside"],
    images: [
      {
        src: "/facility/Bar-1.png",
        alt: "The open-air bar at The Tamarind",
      },
    ],
  },
  {
    slug: "swimming-pool",
    name: "The Swimming Pool",
    listName: "The Swimming Pool",
    jumpLabel: "Swimming Pool",
    category: "Immerse",
    eyebrow: "03 / Immerse",
    tagline: "Still waters, unhurried days.",
    cardDescription: "A 20-metre pool set amid tropical gardens.",
    description:
      "Our 20-metre main swimming pool looks out over the resort gardens, framed by a refined timber deck. A traditional Lingga Yoni water feature adds a distinctly Balinese detail to this peaceful setting. Swim, relax or simply enjoy the greenery at your own pace.",
    specs: ["20 × 7 m", "Garden view", "Timber pool deck"],
    images: [
      {
        src: "/facility/Swimpool-1.webp",
        alt: "The main swimming pool framed by the timber deck and gardens",
      },
      {
        src: "/facility/swimpool-2.webp",
        alt: "Sun loungers along the edge of the swimming pool",
      },
    ],
  },
  {
    slug: "spa",
    name: "The Spa",
    listName: "The Spa",
    jumpLabel: "Spa",
    category: "Restore",
    eyebrow: "04 / Restore",
    tagline: "A quiet space for restoration.",
    cardDescription: "An intimate sanctuary for rest and renewal.",
    description:
      "Within an intimate 51 m² sanctuary, two treatment beds offer a setting for relaxation and renewal. Warm timber, bamboo and terrazzo create a tactile, understated atmosphere that reflects the character of L'escapade. Take a moment to reconnect, unwind and return to a gentler rhythm.",
    specs: ["51 m²", "2 treatment beds"],
    images: [
      {
        src: "/facility/spa-1.png",
        alt: "The treatment room at The Spa at L'escapade",
      },
      {
        src: "/facility/spa-2.png",
        alt: "Two treatment beds inside The Spa",
      },
    ],
  },
  {
    slug: "yoga-shala",
    name: "Yoga Shala",
    listName: "Yoga Shala",
    jumpLabel: "Yoga Shala",
    category: "Reconnect",
    eyebrow: "05 / Reconnect",
    tagline: "Move with intention.",
    cardDescription: "Two settings for mindful movement and stillness.",
    description:
      "Two distinct settings invite guests to reconnect through movement and mindfulness. Our spacious 106 m² covered yoga shala offers a sheltered place for practice, while an outdoor lawn opens to the sunlight, ideal for Surya Namaskar (Sun Salutations) and mindful movement in nature.",
    specs: ["106 m² covered shala", "Outdoor yoga lawn"],
    images: [
      {
        src: "/facility/Yoga-1.png",
        alt: "The covered Yoga Shala surrounded by gardens",
      },
      {
        src: "/facility/Yoga-2.webp",
        alt: "The open-air Yoga Shala pavilion",
      },
    ],
  },
];

export function getFacility(slug: string): Facility | undefined {
  return facilities.find((facility) => facility.slug === slug);
}

export function getFacilityAdjacent(slug: string) {
  const index = facilities.findIndex((facility) => facility.slug === slug);

  if (index === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: facilities[(index - 1 + facilities.length) % facilities.length],
    next: facilities[(index + 1) % facilities.length],
  };
}
