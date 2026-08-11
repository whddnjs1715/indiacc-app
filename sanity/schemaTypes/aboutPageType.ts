import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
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
    }),
    defineField({
      name: 'sectionTitle',
      title: 'Section Title (EN)',
      description: 'Example: "The Chamber"',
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
          preview: {
            select: { title: 'text' },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
  },
})