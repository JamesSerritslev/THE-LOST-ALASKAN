import {HomeIcon} from "@sanity/icons";
import {defineArrayMember, defineField, defineType} from "sanity";
import {paragraphsField, photosField, pictureField, seoFields} from "./fields";

export const homePage = defineType({
  name: "homePage",
  title: "Home",
  type: "document",
  icon: HomeIcon,
  groups: [
    {name: "hero", title: "Top of the page", default: true},
    {name: "story", title: "Story"},
    {name: "highlights", title: "Three cards"},
    {name: "coffee", title: "Coffee photos"},
    {name: "trailer", title: "Trailer photos"},
    {name: "seo", title: "Google"},
  ],
  fields: [
    defineField({
      name: "heroLine1",
      title: "First line under the hours",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroLine2",
      title: "Second line",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "appHeading",
      title: "App heading",
      description: "Shown above the download buttons.",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "storyHeading",
      title: "Heading",
      type: "string",
      group: "story",
      validation: (rule) => rule.required(),
    }),
    paragraphsField("storyParagraphs", "story"),
    pictureField("storyImage", "Photo", "story"),
    defineField({
      name: "highlightsHeading",
      title: "Heading",
      type: "string",
      group: "highlights",
    }),
    defineField({
      name: "highlights",
      title: "Cards",
      description: "Add, remove, or drag to reorder.",
      type: "array",
      group: "highlights",
      of: [defineArrayMember({type: "highlight"})],
    }),
    defineField({
      name: "coffeeHeading",
      title: "Heading",
      type: "string",
      group: "coffee",
    }),
    photosField("coffeePhotos", "Photos", "coffee"),
    defineField({
      name: "trailerHeading",
      title: "Heading",
      type: "string",
      group: "trailer",
    }),
    photosField("trailerPhotos", "Photos", "trailer"),
    ...seoFields(),
  ],
  preview: {
    prepare: () => ({title: "Home"}),
  },
});
