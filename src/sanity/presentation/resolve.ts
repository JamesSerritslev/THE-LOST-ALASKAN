import {defineDocuments, defineLocations} from "sanity/presentation";

export const resolve = {
  mainDocuments: defineDocuments([
    {route: "/", filter: `_id == "homePage"`},
    {route: "/product", filter: `_id == "menuPage"`},
    {route: "/about", filter: `_id == "aboutPage"`},
    {route: "/contact", filter: `_id == "contactPage"`},
  ]),
  locations: {
    homePage: defineLocations({
      select: {title: "storyHeading"},
      resolve: (doc) => ({
        locations: [{title: doc?.title || "Home", href: "/"}],
      }),
    }),
    menuPage: defineLocations({
      select: {title: "heading"},
      resolve: (doc) => ({
        locations: [{title: doc?.title || "Menu", href: "/product"}],
      }),
    }),
    aboutPage: defineLocations({
      select: {title: "heading"},
      resolve: (doc) => ({
        locations: [{title: doc?.title || "About", href: "/about"}],
      }),
    }),
    contactPage: defineLocations({
      select: {title: "heading"},
      resolve: (doc) => ({
        locations: [{title: doc?.title || "Contact", href: "/contact"}],
      }),
    }),
    siteSettings: defineLocations({
      select: {title: "name"},
      resolve: () => ({
        locations: [
          {title: "Home", href: "/"},
          {title: "Menu", href: "/product"},
          {title: "About", href: "/about"},
          {title: "Contact", href: "/contact"},
        ],
      }),
    }),
  },
};
