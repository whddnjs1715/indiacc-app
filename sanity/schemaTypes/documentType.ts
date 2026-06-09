import { defineField, defineType } from 'sanity'

export const documentType = defineType({
  name: 'downloadDocument', 
  title: 'Download Document',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEs',
      title: 'Title (Spanish)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'descriptionEs',
      title: 'Description (Spanish)',
      type: 'text',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Membership', value: 'membership' },
          { title: 'Guidelines', value: 'guidelines' },
          { title: 'Brochure', value: 'brochure' },
        ],
      },
    }),
    defineField({
      name: 'file',
      title: 'PDF File',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
    }),
    defineField({
      name: 'fileSize',
      title: 'File Size (e.g., 2.5 MB)',
      type: 'string',
    }),
  ],
})