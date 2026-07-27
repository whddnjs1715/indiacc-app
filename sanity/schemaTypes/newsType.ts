import { defineField, defineType } from 'sanity'

export const newsType = defineType({
  name: 'news',
  title: 'News',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title (EN)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'titleEs', title: 'Title (ES)', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Category (EN)',
      type: 'string',
      options: {
        list: [
          { title: 'Trade', value: 'Trade' },
          { title: 'Technology', value: 'Technology' },
          { title: 'Culture', value: 'Culture' },
          { title: 'Events', value: 'Events' },
          { title: 'Investment', value: 'Investment' },
          { title: 'Members', value: 'Members' },
        ],
      },
    }),
    defineField({ name: 'categoryEs', title: 'Category (ES)', type: 'string' }),
    defineField({
      name: 'date',
      title: 'Publication Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Description (EN)', type: 'text' }),
    defineField({ name: 'descriptionEs', title: 'Description (ES)', type: 'text' }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'externalUrl',
      title: 'External Article URL',
      description: 'Link to the newspaper/article page',
      type: 'url',
    }),
  ],
  orderings: [
    { title: 'Date, New', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'date', media: 'image' },
  },
})