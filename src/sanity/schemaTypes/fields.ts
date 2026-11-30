import {defineArrayMember, defineField, defineType} from "sanity";

const imageOptions = {hotspot: true} as const;

const altField = defineField({
  name: "alt",
  title: "What is in this photo?",
  type: "string",
  validation: (rule) => rule.required(),
});

export const paragraph = defineType({
  name: "paragraph",
  title: "Paragraph",
  type: "object",
  fields: [
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: "text"},
    prepare: ({title}) => ({title: title || "Empty paragraph"}),
  },
});

export const highlight = defineType({
  name: "highlight",
  title: "Card",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: imageOptions,
      fields: [altField],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: "title", media: "image"},
  },
});

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "network",
      title: "Network",
      type: "string",
      options: {
        list: [
          "Instagram",
          "Facebook",
          "TikTok",
          "YouTube",
          "Pinterest",
          "LinkedIn",
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Link",
      type: "url",
      validation: (rule) =>
        rule.required().uri({scheme: ["http", "https"]}),
    }),
  ],
  preview: {
    select: {title: "network", subtitle: "url"},
  },
});

export function pictureField(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    type: "image",
    group,
    options: imageOptions,
    fields: [altField],
  });
}

export function paragraphsField(name: string, group?: string) {
  return defineField({
    name,
    title: "Paragraphs",
    description: "Add, remove, or drag to reorder.",
    type: "array",
    group,
    of: [defineArrayMember({type: "paragraph"})],
  });
}

export function photosField(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    description:
      "Add, remove, or drag to reorder. Open a photo to replace it or change the description.",
    type: "array",
    group,
    of: [
      defineArrayMember({
        type: "image",
        options: imageOptions,
        fields: [altField],
      }),
    ],
  });
}

export function seoFields() {
  return [
    defineField({
      name: "seoTitle",
      title: "Page title",
      description: "Shown in the browser tab and in Google.",
      type: "string",
      group: "seo",
      validation: (rule) =>
        rule.max(60).warning("Keep the title under 60 characters"),
    }),
    defineField({
      name: "seoDescription",
      title: "Search description",
      description: "The short summary Google may show under the title.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) =>
        rule.max(160).warning("Keep the description under 160 characters"),
    }),
  ];
}
