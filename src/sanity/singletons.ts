export const SINGLETONS = [
  {id: "siteSettings", type: "siteSettings", title: "Site details"},
  {id: "homePage", type: "homePage", title: "Home"},
  {id: "menuPage", type: "menuPage", title: "Menu"},
  {id: "aboutPage", type: "aboutPage", title: "About"},
  {id: "contactPage", type: "contactPage", title: "Contact"},
] as const;

export const SINGLETON_TYPES = new Set<string>(
  SINGLETONS.map((item) => item.type),
);
