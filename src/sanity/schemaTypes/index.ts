import type {SchemaTypeDefinition} from "sanity";
import {aboutPage} from "./aboutPage";
import {contactPage} from "./contactPage";
import {highlight, paragraph, socialLink} from "./fields";
import {homePage} from "./homePage";
import {menuPage} from "./menuPage";
import {siteSettings} from "./siteSettings";

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    siteSettings,
    homePage,
    menuPage,
    aboutPage,
    contactPage,
    paragraph,
    highlight,
    socialLink,
  ],
};
