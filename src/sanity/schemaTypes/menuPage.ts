import {BasketIcon} from "@sanity/icons";
import {defineField, defineType} from "sanity";
import {paragraphsField, pictureField, seoFields} from "./fields";

export const menuPage = defineType({
  name: "menuPage",
  title: "Menu",
  type: "document",
  icon: BasketIcon,
  groups: [
    {name: "top", title: "Top of the page", default: true},
    {name: "board", title: "Menu board"},
    {name: "story", title: "Text and photo"},
    {name: "gallery", title: "Bottom section"},
    {name: "seo", title: "Google"},
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "top",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "lead",
      title: "Intro",
      type: "text",
      rows: 4,
      group: "top",
    }),
    defineField({
      name: "appHeading",
      title: "App heading",
      type: "string",
      group: "top",
    }),
    pictureField("menuImage", "Menu board photo", "board"),
    defineField({
      name: "storyHeading",
      title: "Heading",
      type: "string",
      group: "story",
    }),
    paragraphsField("storyParagraphs", "story"),
    pictureField("storyImage", "Photo", "story"),
    defineField({
      name: "galleryHeading",
      title: "Heading",
      type: "string",
      group: "gallery",
    }),
    pictureField("galleryImage", "Photo", "gallery"),
    defineField({
      name: "galleryText",
      title: "Text",
      type: "text",
      rows: 4,
      group: "gallery",
    }),
    ...seoFields(),
  ],
  preview: {
    prepare: () => ({title: "Menu"}),
  },
});
