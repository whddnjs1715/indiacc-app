import { defineField, defineType } from 'sanity'

export const becomeMemberPageType = defineType({
  name: 'becomeMemberPage',
  title: 'Become a Member Page',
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
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
  },
})