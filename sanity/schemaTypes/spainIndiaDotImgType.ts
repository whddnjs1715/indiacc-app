import { defineField, defineType } from 'sanity'

export const spainIndiaDotImgType = defineType({
  name: 'spainIndiaDotImg',
  title: 'Spain India Dot Image',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Spain India Dot Image',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'title', media: 'image' },
  },
})