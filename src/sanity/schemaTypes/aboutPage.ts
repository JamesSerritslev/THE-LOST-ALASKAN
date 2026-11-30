import {DocumentTextIcon} from "@sanity/icons";
import {defineField, defineType} from "sanity";
import {paragraphsField, pictureField, seoFields} from "./fields";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    {name: "top", title: "Top of the page", default: true},
    {name: "story", title: "Story"},
    {name: "more", title: "Second section"},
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
      rows: 6,
      group: "top",
    }),
    defineField({
      name: "storyHeading",
      title: "Heading",
      type: "string",
      group: "story",
    }),
    paragraphsField("storyParagraphs", "story"),
    pictureField("storyImage", "Photo", "story"),
    defineField({
      name: "moreHeading",
      title: "Heading",
      type: "string",
      group: "more",
    }),
    paragraphsField("moreParagraphs", "more"),
    pictureField("moreImage", "Photo", "more"),
    ...seoFields(),
  ],
  preview: {
    prepare: () => ({title: "About"}),
  },
});
