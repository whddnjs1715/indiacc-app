import { defineField, defineType } from 'sanity'

export const indoSpanishTiesType = defineType({
  name: 'indoSpanishTies',
  title: 'Indo-Spanish Ties Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title (EN)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroTitleEs',
      title: 'Hero Title (ES)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sectionTitle',
      title: 'Section Title (EN)',
      description: 'Example: "Bilateral relationship"',
      type: 'string',
    }),
    defineField({
      name: 'sectionTitleEs',
      title: 'Section Title (ES)',
      type: 'string',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image (parallax)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'paragraphs',
      title: 'Paragraphs',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'paragraph',
          fields: [
            { name: 'text', title: 'Text (EN)', type: 'text' },
            { name: 'textEs', title: 'Text (ES)', type: 'text' },
          ],
          preview: { select: { title: 'text' } },
        },
      ],
    }),
    defineField({
      name: 'sectorsTitle',
      title: 'Sectors Title (EN)',
      description: 'Example: "Strategic Sectors"',
      type: 'string',
    }),
    defineField({
      name: 'sectorsTitleEs',
      title: 'Sectors Title (ES)',
      type: 'string',
    }),
    defineField({
      name: 'sectorsIntro',
      title: 'Sectors Intro Text (EN)',
      description: 'Example: "We focus on key high-impact global sectors, including:"',
      type: 'string',
    }),
    defineField({
      name: 'sectorsIntroEs',
      title: 'Sectors Intro Text (ES)',
      type: 'string',
    }),
    defineField({
      name: 'sectors',
      title: 'Strategic Sectors',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'sector',
          fields: [
            { name: 'name', title: 'Sector Name (EN)', type: 'string' },
            { name: 'nameEs', title: 'Sector Name (ES)', type: 'string' },
          ],
          preview: { select: { title: 'name' } },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'sectionTitle', media: 'heroImage' },
  },
})