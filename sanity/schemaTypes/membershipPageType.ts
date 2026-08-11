import { defineField, defineType } from 'sanity'

export const membershipPageType = defineType({
  name: 'membershipPage',
  title: 'Membership Page',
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
      title: 'Text Section Title (EN)',
      description: 'Example: "Benefits"',
      type: 'string',
    }),
    defineField({
      name: 'sectionTitleEs',
      title: 'Text Section Title (ES)',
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
      name: 'benefitsTitle',
      title: 'Benefits Section Title (EN)',
      description: 'Example: "Why Become a Member"',
      type: 'string',
    }),
    defineField({
      name: 'benefitsTitleEs',
      title: 'Benefits Section Title (ES)',
      type: 'string',
    }),
    defineField({
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'benefit',
          fields: [
            { name: 'icon', title: 'Icon', type: 'image' },
            { name: 'title', title: 'Title (EN)', type: 'string' },
            { name: 'titleEs', title: 'Title (ES)', type: 'string' },
            { name: 'description', title: 'Description (EN)', type: 'text' },
            { name: 'descriptionEs', title: 'Description (ES)', type: 'text' },
          ],
          preview: {
            select: { title: 'title', media: 'icon' },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
  },
})