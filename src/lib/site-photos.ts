/**
 * Freely licensed photos used on the site, with the credit each licence asks for.
 *
 * They show places, not our homes. Never caption one in a way that suggests
 * Pasturelands bought, sold or renovated the building in it.
 */
export type Photo = {
  src: string;
  alt: string;
  /** Short, factual caption: what and where. */
  place: string;
  author: string;
  title: string;
  sourceUrl: string;
  licence: string;
  licenceUrl: string;
};

const bySa4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

const ikoyi = {
  src: "/images/photos/ikoyi-lagos.webp",
  alt: "Rooftops, palms and apartment blocks in Ikoyi, with the Lekki-Ikoyi bridge in the distance",
  place: "Ikoyi, Lagos",
  author: "Reginald Bassey",
  title: "Ikoyi and Beyond",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Ikoyi_and_Beyond.jpg",
  ...bySa4,
};

const katampeHome = {
  src: "/images/photos/katampe-home.webp",
  alt: "A cream two-storey family house behind a compound wall, with other homes around it",
  place: "Katampe, Abuja",
  author: "Paulo SP / Wikimedia",
  title: "Stately home from Katampe Hill, Abuja (IMG 9764)",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Stately_home_from_Katampe_Hill,_Abuja,_Nigeria_-_2019-11-08_-_IMG_9764.jpg",
  ...bySa4,
};

const katampeRoofs = {
  ...katampeHome,
  src: "/images/photos/katampe-roofs.webp",
  alt: "Large family homes with red, white and black roofs",
  title: "Stately home from Katampe Hill, Abuja (IMG 9762)",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Stately_home_from_Katampe_Hill,_Abuja,_Nigeria_-_2019-11-08_-_IMG_9762.jpg",
};

const ikoyiGardens = {
  ...ikoyi,
  src: "/images/photos/ikoyi-gardens.webp",
  alt: "Homes among tall trees in Ikoyi, with the lagoon and Victoria Island behind",
  title: "Ikoyi, Lagos, Nigeria",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Ikoyi,_Lagos,_Nigeria.jpg",
};

const ikoyiStreet = {
  ...ikoyi,
  src: "/images/photos/ikoyi-street.webp",
  alt: "A palm-lined street of houses and flats in Ikoyi",
};

/**
 * Which photo goes where. Beside anything about homes for sale, use a view of a
 * neighbourhood, so that no single house looks like one of our listings.
 */
export const photos = {
  hero: ikoyi,
  buyers: ikoyiGardens,
  who: katampeRoofs,
  verify: ikoyiStreet,
  about: ikoyiGardens,
  homes: ikoyiStreet,
  sell: katampeHome,
  guideAbuja: katampeRoofs,
  guideLagos: ikoyi,
  guideAbroad: ikoyiGardens,
  guideInherited: katampeHome,
} satisfies Record<string, Photo>;

/** One entry per original photo, for the credits page. */
export const creditedPhotos: Photo[] = [ikoyi, ikoyiGardens, katampeHome, katampeRoofs];
