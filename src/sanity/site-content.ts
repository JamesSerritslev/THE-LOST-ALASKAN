export type Photo = {
  src: string;
  alt: string;
  objectPosition?: string;
  /** Presentation overlay target. Present only while editing. */
  edit?: string;
};

export type TextCard = {
  title: string;
  text: string;
  image: Photo;
};

const seoDescription =
  "It started in Alaska—where coffee isn’t cute, it’s necessary. For early mornings, long days, cold rain, open doors, and neighbors who don’t knock.";

const brandLead =
  "It started in Alaska—where coffee isn’t cute, it’s necessary. For early mornings, long days, cold rain, open doors, and neighbors who don’t knock. If you showed up, you drank coffee. If the spoon didn’t stand up, we tried again. Sometimes there was Baileys. Sometimes there wasn’t. Either way, the coffee was on.";

const brandSouth =
  "From tiny coffee carts to years behind the bar; dabbling here, mixing this and that, too mastering the craft, we learned one thing fast: good coffee takes a lot of effort. Damn Good coffee, takes obsession.";

const brandGather =
  "So we built The Lost Alaskan for real life for us to gather, because community doesn’t just magically happen—all of us build this experience, one cup at a time.";

const loremA =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const loremB =
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const loremC =
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

export const siteFallback = {
  name: "THE LOST ALASKAN",
  legalName: "The Lost Alaskan",
  tagline: "Not Good... Damn Good",
  description: seoDescription,
  email: "damngoodcoffee@thelostalaskan.com",
  phone: "(385) 358-4851",
  street: "232 N Main St",
  city: "Kaysville",
  region: "UT",
  postalCode: "84037-1402",
  businessHours: "Business 6AM – 5PM",
  vibeHours: "Vibes 7AM – 5PM",
  orderUrl: "https://thelostalaskan.craverapp.com/",
  appStoreUrl: "https://apps.apple.com/us/app/the-lost-alaskan/id6758964512",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=ca.craver.thelostalaskan&pcampaignid=web_share",
  orderLabel: "Order online",
  menuButtonLabel: "See the menu",
  directionsLabel: "Get directions",
  followLabel: "Follow us!",
  homeLabel: "Home",
  menuLabel: "Menu",
  aboutLabel: "About",
  contactLabel: "Contact",
  logo: {
    src: "/apple-icon.png",
    alt: "The Lost Alaskan bear",
  },
  social: [
    {network: "Instagram", url: "https://www.instagram.com/the_lost_alaskan_/"},
    {network: "Facebook", url: "https://www.facebook.com/the.lost.alaskan/"},
    {network: "TikTok", url: "https://www.tiktok.com/@the.lost.alaskan"},
    {network: "YouTube", url: "https://www.youtube.com/@The_Lost_Alaskan"},
    {network: "Pinterest", url: "https://www.pinterest.com/thelostalaskan/"},
    {network: "LinkedIn", url: "https://www.linkedin.com/in/thelostalaskan"},
  ],
};

export const homeFallback = {
  seoTitle: "THE LOST ALASKAN | Not Good... Damn Good",
  seoDescription,
  heroLine1: "Damn good coffee, matcha, and chai.",
  heroLine2: "Walk up, drive through, or order online!",
  appHeading: "Download our app!",
  storyHeading: "The Lost Alaskan",
  storyParagraphs: [brandLead, "That mindset followed us south.", brandSouth, brandGather],
  storyImage: {
    src: "/images/drive-download-20261014T165720Z-1-001/DMR%20WATERSIDE.jpg",
    alt: "A bag of Deadman's Reach dark roast standing on a rock beside blue water",
  },
  highlightsHeading: "Lorem ipsum dolor sit amet",
  highlights: [
    {
      title: "Lorem ipsum",
      text: loremA,
      image: {
        src: "/images/drive-download-20261014T165720Z-1-001/Wicked%20Wolf%202lb%20%26%2012oz_human%20holding%20basket%20in%20woods.jpg",
        alt: "Three bags of Raven's Brew Wicked Wolf held in a basket in the woods",
      },
    },
    {
      title: "Lorem ipsum",
      text: loremB,
      image: {
        src: "/images/drive-download-20261014T165720Z-1-001/cold%20brew%20on%20pink.jpg",
        alt: "Two glasses of iced coffee with cream swirling through, on a pink background",
      },
    },
    {
      title: "Lorem ipsum",
      text: loremC,
      image: {
        src: "/images/drive-download-20261014T165720Z-1-001/Coffee%20Culture_chemex%20and%20coffee.jpg",
        alt: "A glass mug of black coffee beside a Chemex brewer",
      },
    },
  ] satisfies TextCard[],
  coffeeHeading: "Lorem ipsum dolor sit amet",
  coffeePhotos: [
    {
      src: "/images/drive-download-20261014T165720Z-1-001/cold%20brew%20on%20yellow%20%281%29.jpg",
      alt: "Milk poured from a steel pitcher into an iced coffee on a yellow background",
    },
    {
      src: "/images/drive-download-20261014T165720Z-1-001/Deadman_s%20Reach%2012oz_cold%20brew%20picnic.jpg",
      alt: "Deadman's Reach coffee and iced cups on a yellow picnic blanket",
    },
    {
      src: "/images/drive-download-20261014T165720Z-1-001/DMR%20COFFEE%20EQUIP.jpg",
      alt: "A bag of Deadman's Reach surrounded by a French press, moka pot, and coffee beans",
    },
    {
      src: "/images/drive-download-20261014T165720Z-1-001/WOLF%20FIRE.jpg",
      alt: "A bag of Wicked Wolf dark roast coffee beside a campfire",
    },
    {
      src: "/images/drive-download-20261014T165720Z-1-001/DMR%20FALL.jpg",
      alt: "A bag of Deadman's Reach dark roast laid over red and gold autumn leaves",
    },
    {
      src: "/images/drive-download-20261014T165720Z-1-001/CWW%20GR%20FALL%20APPLE%20BASKET.jpg",
      alt: "A bag of Wicked Wolf coffee standing in a basket of red apples",
    },
  ] satisfies Photo[],
  trailerHeading: "Lorem ipsum dolor sit amet",
  trailerPhotos: [
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Greenhouse%20and%20Coffee%20Trailer.JPG",
      alt: "The white Lost Alaskan trailer beside a glass greenhouse, with patio umbrellas and mountains behind",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Coffee%20Cart.JPG",
      alt: "White coffee trailer with the service window open, string lights, and the Lost Alaskan sign",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Walk_up_W_Menu.JPG",
      alt: "Walk-up window with stacked cups, syrup pumps, and the drink menu board",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Drive-Thru.JPG",
      alt: "The Lost Alaskan trailer with an open sign, wooden steps, and snowy mountains behind",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Parking%20Lot%20View.JPG",
      alt: "The white trailer and glass greenhouse from the parking lot",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/Close%20up%20Drive_Thru.JPG",
      alt: "Drive-up side of the trailer with the open sign, service window, and menu board",
    },
    {
      src: "/images/drive-download-20261014T165810Z-1-001/DSC_0011.JPG",
      alt: "Side of the white trailer with the service window, hours sign, and menu board",
    },
  ] satisfies Photo[],
};

export const aboutFallback = {
  seoTitle: "About",
  seoDescription,
  heading: "The Lost Alaskan",
  lead: brandLead,
  storyHeading: "That mindset followed us south.",
  storyParagraphs: [brandSouth, brandGather],
  storyImage: {
    src: "/images/drive-download-20261014T165720Z-1-001/WOLF%202LB_PINK%20WITH%20FERN%20LEAVES.jpg",
    alt: "A two-pound bag of Raven's Brew Wicked Wolf on a wood round with fern leaves",
  },
  moreHeading: "Lorem ipsum dolor sit amet",
  moreParagraphs: [loremA, loremB],
  moreImage: {
    src: "/images/drive-download-20261014T165810Z-1-001/GeenHouse.JPG",
    alt: "Glass greenhouse with cushioned benches, wicker chairs, and string lights",
  },
};

export const menuFallback = {
  seoTitle: "Menu",
  seoDescription,
  heading: "Lorem ipsum",
  lead: loremA,
  appHeading: "Download our app!",
  menuImage: {
    src: "/images/Screenshot%202026-10-14%20122141.png",
    alt: "The Lost Alaskan menu board.",
  },
  storyHeading: "Lorem ipsum dolor sit amet",
  storyParagraphs: [loremA, loremB],
  storyImage: {
    src: "/images/drive-download-20261014T165720Z-1-001/Deadman_s%20Reach%2012oz_coffee%20ice%20cubes.jpg",
    alt: "Milk poured over coffee ice cubes beside a bag of Deadman's Reach",
  },
  galleryHeading: "Lorem ipsum",
  galleryText: loremC,
  galleryImage: {
    src: "/images/drive-download-20261014T165810Z-1-001/Walk-Up.JPG",
    alt: "Walk-up window with cups, a La Marzocco machine, and syrup bottles",
  },
};

export const contactFallback = {
  seoTitle: "Contact",
  seoDescription,
  heading: "Lorem ipsum",
  lead: loremA,
  sectionHeading: "Lorem ipsum",
  paragraphs: [loremA, loremB],
};
