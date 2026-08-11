import { defineField, defineType } from 'sanity'

export const newsPageType = defineType({
  name: 'newsPage',
  title: 'News Page',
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
      name: 'subTitle',
      title: 'Sub Title (EN)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subTitleEs',
      title: 'Sub Title (ES)',
      type: 'string',
    }),
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
  },
})