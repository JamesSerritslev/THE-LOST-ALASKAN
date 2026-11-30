import {createDataAttribute, stegaClean} from "next-sanity";
import {cache} from "react";
import {siteConfig} from "@/lib/site";
import {imagePosition, imageUrl} from "./image";
import {sanityFetch} from "./live";
import {
  aboutFallback,
  contactFallback,
  homeFallback,
  menuFallback,
  siteFallback,
  type Photo,
  type TextCard,
} from "../site-content";

type SanityImage = {
  _key?: string;
  alt?: string;
  asset?: {_ref?: string} | null;
  hotspot?: {x?: number; y?: number} | null;
} | null;

type EditTarget = {id: string; type: string; path: string};

type Paragraph = {text?: string | null};

async function read<T>(id: string): Promise<T | null> {
  try {
    const {data} = await sanityFetch({
      query: `*[_id == $id][0]`,
      params: {id},
    });
    return (data as T) ?? null;
  } catch (error) {
    console.error(`Sanity read failed for ${id}`, error);
    return null;
  }
}

function text(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function link(value: unknown, fallback: string) {
  const raw = typeof value === "string" ? stegaClean(value).trim() : "";
  return raw || fallback;
}

function editAttribute(target?: EditTarget) {
  if (!target) return undefined;
  return createDataAttribute({
    id: target.id,
    type: target.type,
    path: target.path,
  }).toString();
}

function paragraphs(value: Paragraph[] | null | undefined, fallback: string[]) {
  if (!Array.isArray(value)) return fallback;
  const lines = value
    .map((item) => item.text?.trim() || "")
    .filter(Boolean);
  return lines.length > 0 ? lines : fallback;
}

function photo(
  value: SanityImage | undefined,
  fallback: Photo,
  width: number,
  edit?: EditTarget,
): Photo {
  const src = imageUrl(value, width);
  const picture = !src
    ? fallback
    : {
        src,
        alt: value?.alt?.trim() || fallback.alt,
        objectPosition: imagePosition(value),
      };
  return edit && value?.asset?._ref ? {...picture, edit: editAttribute(edit)} : picture;
}

function photos(
  value: SanityImage[] | null | undefined,
  fallback: Photo[],
  width: number,
  edit?: {id: string; type: string; array: string},
) {
  if (!Array.isArray(value)) return fallback;
  const mapped = value.flatMap((item) => {
    const src = imageUrl(item, width);
    if (!src || !item) return [];
    return [
      photo(item, {src, alt: item.alt?.trim() || ""}, width, edit && item._key
        ? {id: edit.id, type: edit.type, path: `${edit.array}[_key=="${item._key}"]`}
        : undefined),
    ];
  });
  return mapped.length > 0 ? mapped : fallback;
}

export type SiteChrome = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  orderUrl: string;
  orderLabel: string;
  menuButtonLabel: string;
  directionsLabel: string;
  followLabel: string;
  appStoreUrl: string;
  playStoreUrl: string;
  businessHours: string;
  vibeHours: string;
  logoSrc: string;
  nav: {href: string; label: string}[];
  social: {label: string; href: string}[];
  sameAs: string[];
};

export const getSiteChrome = cache(async (): Promise<SiteChrome> => {
  const doc = await read<Record<string, unknown>>("siteSettings");
  const fallback = siteFallback;
  const social = Array.isArray(doc?.social)
    ? doc.social.flatMap((item) => {
        const link = item as {network?: string; url?: string};
        const label = stegaClean(link.network || "");
        const href = stegaClean(link.url || "");
        if (!label || !href) return [];
        return [{label, href}];
      })
    : fallback.social.map((item) => ({label: item.network, href: item.url}));

  const logo = photo(doc?.logo as SanityImage, fallback.logo, 256, {
    id: "siteSettings",
    type: "siteSettings",
    path: "logo",
  });

  return {
    name: text(doc?.name, fallback.name),
    legalName: text(doc?.legalName, fallback.legalName),
    tagline: text(doc?.tagline, fallback.tagline),
    description: fallback.description,
    email: text(doc?.email, fallback.email),
    phone: text(doc?.phone, fallback.phone),
    address: {
      street: text(doc?.street, fallback.street),
      city: text(doc?.city, fallback.city),
      region: text(doc?.region, fallback.region),
      postalCode: text(doc?.postalCode, fallback.postalCode),
      country: siteConfig.address.country,
    },
    orderUrl: link(doc?.orderUrl, fallback.orderUrl),
    orderLabel: text(doc?.orderLabel, fallback.orderLabel),
    menuButtonLabel: text(doc?.menuButtonLabel, fallback.menuButtonLabel),
    directionsLabel: text(doc?.directionsLabel, fallback.directionsLabel),
    followLabel: text(doc?.followLabel, fallback.followLabel),
    appStoreUrl: link(doc?.appStoreUrl, fallback.appStoreUrl),
    playStoreUrl: link(doc?.playStoreUrl, fallback.playStoreUrl),
    businessHours: text(doc?.businessHours, fallback.businessHours),
    vibeHours: text(doc?.vibeHours, fallback.vibeHours),
    logoSrc: logo.src,
    nav: [
      {href: "/", label: text(doc?.homeLabel, fallback.homeLabel)},
      {href: "/product", label: text(doc?.menuLabel, fallback.menuLabel)},
      {href: "/about", label: text(doc?.aboutLabel, fallback.aboutLabel)},
      {href: "/contact", label: text(doc?.contactLabel, fallback.contactLabel)},
    ],
    social: social.length > 0 ? social : fallback.social.map((item) => ({label: item.network, href: item.url})),
    sameAs: [
      link(doc?.orderUrl, fallback.orderUrl),
      ...(social.length > 0 ? social.map((item) => item.href) : fallback.social.map((item) => item.url)),
    ],
  };
});

export function toBusiness(chrome: SiteChrome) {
  return {
    name: stegaClean(chrome.name),
    legalName: stegaClean(chrome.legalName),
    description: stegaClean(chrome.description),
    email: stegaClean(chrome.email),
    phone: stegaClean(chrome.phone),
    address: {
      street: stegaClean(chrome.address.street),
      city: stegaClean(chrome.address.city),
      region: stegaClean(chrome.address.region),
      postalCode: stegaClean(chrome.address.postalCode),
      country: chrome.address.country,
    },
    orderUrl: chrome.orderUrl,
    sameAs: chrome.sameAs.map((url) => stegaClean(url)),
  };
}

export type HomeContent = Omit<
  typeof homeFallback,
  "storyImage" | "highlights" | "coffeePhotos" | "trailerPhotos"
> & {
  storyImage: Photo;
  highlights: TextCard[];
  coffeePhotos: Photo[];
  trailerPhotos: Photo[];
};

export const getHomePage = cache(async (): Promise<HomeContent> => {
  const doc = await read<{
    seoTitle?: string;
    seoDescription?: string;
    heroLine1?: string;
    heroLine2?: string;
    appHeading?: string;
    storyHeading?: string;
    storyParagraphs?: Paragraph[];
    storyImage?: SanityImage;
    highlightsHeading?: string;
    highlights?: {_key?: string; title?: string; text?: string; image?: SanityImage}[];
    coffeeHeading?: string;
    coffeePhotos?: SanityImage[];
    trailerHeading?: string;
    trailerPhotos?: SanityImage[];
  }>("homePage");
  if (!doc) return homeFallback;

  const highlights: TextCard[] = Array.isArray(doc.highlights)
    ? doc.highlights.flatMap((item, index) => {
        const fallback = homeFallback.highlights[index] ?? homeFallback.highlights[0];
        const image = photo(
          item.image,
          fallback.image,
          1400,
          item._key
            ? {id: "homePage", type: "homePage", path: `highlights[_key=="${item._key}"].image`}
            : undefined,
        );
        const title = item.title?.trim();
        const body = item.text?.trim();
        if (!title && !body && !item.image?.asset?._ref) return [];
        return [{title: title || fallback.title, text: body || fallback.text, image}];
      })
    : homeFallback.highlights;

  return {
    seoTitle: text(doc.seoTitle, homeFallback.seoTitle),
    seoDescription: text(doc.seoDescription, homeFallback.seoDescription),
    heroLine1: text(doc.heroLine1, homeFallback.heroLine1),
    heroLine2: text(doc.heroLine2, homeFallback.heroLine2),
    appHeading: text(doc.appHeading, homeFallback.appHeading),
    storyHeading: text(doc.storyHeading, homeFallback.storyHeading),
    storyParagraphs: paragraphs(doc.storyParagraphs, homeFallback.storyParagraphs),
    storyImage: photo(doc.storyImage, homeFallback.storyImage, 1600, {
      id: "homePage",
      type: "homePage",
      path: "storyImage",
    }),
    highlightsHeading: text(doc.highlightsHeading, homeFallback.highlightsHeading),
    highlights: highlights.length > 0 ? highlights : homeFallback.highlights,
    coffeeHeading: text(doc.coffeeHeading, homeFallback.coffeeHeading),
    coffeePhotos: photos(doc.coffeePhotos, homeFallback.coffeePhotos, 1400, {
      id: "homePage",
      type: "homePage",
      array: "coffeePhotos",
    }),
    trailerHeading: text(doc.trailerHeading, homeFallback.trailerHeading),
    trailerPhotos: photos(doc.trailerPhotos, homeFallback.trailerPhotos, 1400, {
      id: "homePage",
      type: "homePage",
      array: "trailerPhotos",
    }),
  };
});

export type AboutContent = Omit<typeof aboutFallback, "storyImage" | "moreImage"> & {
  storyImage: Photo;
  moreImage: Photo;
};

export const getAboutPage = cache(async (): Promise<AboutContent> => {
  const doc = await read<{
    seoTitle?: string;
    seoDescription?: string;
    heading?: string;
    lead?: string;
    storyHeading?: string;
    storyParagraphs?: Paragraph[];
    storyImage?: SanityImage;
    moreHeading?: string;
    moreParagraphs?: Paragraph[];
    moreImage?: SanityImage;
  }>("aboutPage");
  if (!doc) return aboutFallback;
  return {
    seoTitle: text(doc.seoTitle, aboutFallback.seoTitle),
    seoDescription: text(doc.seoDescription, aboutFallback.seoDescription),
    heading: text(doc.heading, aboutFallback.heading),
    lead: text(doc.lead, aboutFallback.lead),
    storyHeading: text(doc.storyHeading, aboutFallback.storyHeading),
    storyParagraphs: paragraphs(doc.storyParagraphs, aboutFallback.storyParagraphs),
    storyImage: photo(doc.storyImage, aboutFallback.storyImage, 1600, {
      id: "aboutPage",
      type: "aboutPage",
      path: "storyImage",
    }),
    moreHeading: text(doc.moreHeading, aboutFallback.moreHeading),
    moreParagraphs: paragraphs(doc.moreParagraphs, aboutFallback.moreParagraphs),
    moreImage: photo(doc.moreImage, aboutFallback.moreImage, 1600, {
      id: "aboutPage",
      type: "aboutPage",
      path: "moreImage",
    }),
  };
});

export type MenuContent = Omit<typeof menuFallback, "menuImage" | "storyImage" | "galleryImage"> & {
  menuImage: Photo;
  storyImage: Photo;
  galleryImage: Photo;
};

export const getMenuPage = cache(async (): Promise<MenuContent> => {
  const doc = await read<{
    seoTitle?: string;
    seoDescription?: string;
    heading?: string;
    lead?: string;
    appHeading?: string;
    menuImage?: SanityImage;
    storyHeading?: string;
    storyParagraphs?: Paragraph[];
    storyImage?: SanityImage;
    galleryHeading?: string;
    galleryText?: string;
    galleryImage?: SanityImage;
  }>("menuPage");
  if (!doc) return menuFallback;
  return {
    seoTitle: text(doc.seoTitle, menuFallback.seoTitle),
    seoDescription: text(doc.seoDescription, menuFallback.seoDescription),
    heading: text(doc.heading, menuFallback.heading),
    lead: text(doc.lead, menuFallback.lead),
    appHeading: text(doc.appHeading, menuFallback.appHeading),
    menuImage: photo(doc.menuImage, menuFallback.menuImage, 1400, {
      id: "menuPage",
      type: "menuPage",
      path: "menuImage",
    }),
    storyHeading: text(doc.storyHeading, menuFallback.storyHeading),
    storyParagraphs: paragraphs(doc.storyParagraphs, menuFallback.storyParagraphs),
    storyImage: photo(doc.storyImage, menuFallback.storyImage, 1600, {
      id: "menuPage",
      type: "menuPage",
      path: "storyImage",
    }),
    galleryHeading: text(doc.galleryHeading, menuFallback.galleryHeading),
    galleryText: text(doc.galleryText, menuFallback.galleryText),
    galleryImage: photo(doc.galleryImage, menuFallback.galleryImage, 1600, {
      id: "menuPage",
      type: "menuPage",
      path: "galleryImage",
    }),
  };
});

export type ContactContent = typeof contactFallback;

export const getContactPage = cache(async (): Promise<ContactContent> => {
  const doc = await read<{
    seoTitle?: string;
    seoDescription?: string;
    heading?: string;
    lead?: string;
    sectionHeading?: string;
    paragraphs?: Paragraph[];
  }>("contactPage");
  if (!doc) return contactFallback;
  return {
    seoTitle: text(doc.seoTitle, contactFallback.seoTitle),
    seoDescription: text(doc.seoDescription, contactFallback.seoDescription),
    heading: text(doc.heading, contactFallback.heading),
    lead: text(doc.lead, contactFallback.lead),
    sectionHeading: text(doc.sectionHeading, contactFallback.sectionHeading),
    paragraphs: paragraphs(doc.paragraphs, contactFallback.paragraphs),
  };
});
