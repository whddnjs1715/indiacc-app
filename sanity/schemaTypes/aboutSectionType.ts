import { defineField, defineType } from 'sanity'

export const aboutSectionType = defineType({
  name: 'aboutSection',
  title: 'About Section (Home Page)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title (EN)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titleEs',
      title: 'Title (ES)',
      type: 'string',
    }),
    defineField({
      name: 'paragraphs',
      title: 'Paragraphs',
      description: 'The first 2 paragraphs are always visible. The rest appear when "See more" is clicked.',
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
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      description: 'YouTube embed URL or direct video file URL. Leave empty to hide the video block.',
      type: 'url',
    }),
  ],
  preview: {
    select: { title: 'title', media: 'backgroundImage' },
  },
})