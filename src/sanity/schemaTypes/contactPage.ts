import {EnvelopeIcon} from "@sanity/icons";
import {defineField, defineType} from "sanity";
import {paragraphsField, seoFields} from "./fields";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact",
  type: "document",
  icon: EnvelopeIcon,
  groups: [
    {name: "top", title: "Page text", default: true},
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
      name: "sectionHeading",
      title: "Section heading",
      type: "string",
      group: "top",
    }),
    paragraphsField("paragraphs", "top"),
    ...seoFields(),
  ],
  preview: {
    prepare: () => ({title: "Contact"}),
  },
});