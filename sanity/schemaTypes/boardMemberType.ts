import { defineField, defineType } from 'sanity'

export const boardMemberType = defineType({
  name: 'boardMember',
  title: 'Board Member',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name & Surname',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position in ICC (EN)',
      type: 'string',
    }),
    defineField({
      name: 'positionEs',
      title: 'Position in ICC (ES)',
      type: 'string',
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
    }),
    defineField({
      name: 'companyPosition',
      title: 'Position in Company',
      type: 'string',
    }),
    defineField({
      name: 'bio',
      title: 'Introduction Text (EN)',
      type: 'text',
    }),
    defineField({
      name: 'bioEs',
      title: 'Introduction Text (ES)',
      type: 'text',
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
  ],
  orderings: [
    { title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', subtitle: 'position', media: 'image' },
  },
})