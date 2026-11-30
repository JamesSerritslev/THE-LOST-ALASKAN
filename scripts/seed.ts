import {createReadStream} from "node:fs";
import path from "node:path";
import {getCliClient} from "sanity/cli";
import {
  aboutFallback,
  contactFallback,
  homeFallback,
  menuFallback,
  siteFallback,
  type Photo,
} from "../src/sanity/site-content";

const client = getCliClient({apiVersion: "2026-11-30"});
const uploaded = new Map<string, string>();
let keyCount = 0;

function key() {
  keyCount += 1;
  return `k${keyCount}`;
}

function fileFor(src: string) {
  if (src === "/apple-icon.png") return path.join(process.cwd(), "src", "app", "apple-icon.png");
  const relative = decodeURIComponent(src).replace(/^\//, "");
  return path.join(process.cwd(), "public", relative);
}

async function upload(src: string) {
  const existing = uploaded.get(src);
  if (existing) return existing;
  const filename = path.basename(fileFor(src));
  const asset = await client.assets.upload("image", createReadStream(fileFor(src)), {filename});
  uploaded.set(src, asset._id);
  return asset._id;
}

async function image(photo: Photo, withKey = false) {
  return {
    ...(withKey ? {_key: key()} : {}),
    _type: "image",
    alt: photo.alt,
    asset: {_type: "reference", _ref: await upload(photo.src)},
  };
}

function paragraphs(lines: string[]) {
  return lines.map((text) => ({_key: key(), _type: "paragraph", text}));
}

async function main() {
  const logo = await image(siteFallback.logo);
  const settings = {
    _id: "siteSettings",
    _type: "siteSettings",
    name: siteFallback.name,
    legalName: siteFallback.legalName,
    tagline: siteFallback.tagline,
    logo,
    email: siteFallback.email,
    phone: siteFallback.phone,
    street: siteFallback.street,
    city: siteFallback.city,
    region: siteFallback.region,
    postalCode: siteFallback.postalCode,
    businessHours: siteFallback.businessHours,
    vibeHours: siteFallback.vibeHours,
    orderUrl: siteFallback.orderUrl,
    appStoreUrl: siteFallback.appStoreUrl,
    playStoreUrl: siteFallback.playStoreUrl,
    orderLabel: siteFallback.orderLabel,
    menuButtonLabel: siteFallback.menuButtonLabel,
    directionsLabel: siteFallback.directionsLabel,
    followLabel: siteFallback.followLabel,
    homeLabel: siteFallback.homeLabel,
    menuLabel: siteFallback.menuLabel,
    aboutLabel: siteFallback.aboutLabel,
    contactLabel: siteFallback.contactLabel,
    social: siteFallback.social.map((item) => ({
      _key: key(),
      _type: "socialLink",
      network: item.network,
      url: item.url,
    })),
  };

  const home = {
    _id: "homePage",
    _type: "homePage",
    seoTitle: homeFallback.seoTitle,
    seoDescription: homeFallback.seoDescription,
    heroLine1: homeFallback.heroLine1,
    heroLine2: homeFallback.heroLine2,
    appHeading: homeFallback.appHeading,
    storyHeading: homeFallback.storyHeading,
    storyParagraphs: paragraphs(homeFallback.storyParagraphs),
    storyImage: await image(homeFallback.storyImage),
    highlightsHeading: homeFallback.highlightsHeading,
    highlights: await Promise.all(
      homeFallback.highlights.map(async (item) => ({
        _key: key(),
        _type: "highlight",
        title: item.title,
        text: item.text,
        image: await image(item.image),
      })),
    ),
    coffeeHeading: homeFallback.coffeeHeading,
    coffeePhotos: await Promise.all(homeFallback.coffeePhotos.map((photo) => image(photo, true))),
    trailerHeading: homeFallback.trailerHeading,
    trailerPhotos: await Promise.all(homeFallback.trailerPhotos.map((photo) => image(photo, true))),
  };

  const about = {
    _id: "aboutPage",
    _type: "aboutPage",
    seoTitle: aboutFallback.seoTitle,
    seoDescription: aboutFallback.seoDescription,
    heading: aboutFallback.heading,
    lead: aboutFallback.lead,
    storyHeading: aboutFallback.storyHeading,
    storyParagraphs: paragraphs(aboutFallback.storyParagraphs),
    storyImage: await image(aboutFallback.storyImage),
    moreHeading: aboutFallback.moreHeading,
    moreParagraphs: paragraphs(aboutFallback.moreParagraphs),
    moreImage: await image(aboutFallback.moreImage),
  };

  const menu = {
    _id: "menuPage",
    _type: "menuPage",
    seoTitle: menuFallback.seoTitle,
    seoDescription: menuFallback.seoDescription,
    heading: menuFallback.heading,
    lead: menuFallback.lead,
    appHeading: menuFallback.appHeading,
    menuImage: await image(menuFallback.menuImage),
    storyHeading: menuFallback.storyHeading,
    storyParagraphs: paragraphs(menuFallback.storyParagraphs),
    storyImage: await image(menuFallback.storyImage),
    galleryHeading: menuFallback.galleryHeading,
    galleryText: menuFallback.galleryText,
    galleryImage: await image(menuFallback.galleryImage),
  };

  const contact = {
    _id: "contactPage",
    _type: "contactPage",
    seoTitle: contactFallback.seoTitle,
    seoDescription: contactFallback.seoDescription,
    heading: contactFallback.heading,
    lead: contactFallback.lead,
    sectionHeading: contactFallback.sectionHeading,
    paragraphs: paragraphs(contactFallback.paragraphs),
  };

  const documents = [settings, home, about, menu, contact];
  for (const doc of documents) {
    await client.createOrReplace(doc as never);
    console.log(`Published ${doc._id}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
