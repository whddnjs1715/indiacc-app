import { defineField, defineType } from 'sanity'

export const contactPageType = defineType({
  name: 'contactPage',
  title: 'Contact Page',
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
    }),
    defineField({
      name: 'subTitleEs',
      title: 'Sub Title (ES)',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Address (EN)',
      type: 'string',
    }),
    defineField({
      name: 'addressEs',
      title: 'Address (ES)',
      type: 'string',
    }),
    defineField({
      name: 'phone1',
      title: 'Phone 1',
      type: 'string',
    }),
    defineField({
      name: 'phone2',
      title: 'Phone 2',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'officeHoursDays',
      title: 'Office Hours - Days (EN)',
      description: 'Example: Monday - Friday',
      type: 'string',
    }),
    defineField({
      name: 'officeHoursDaysEs',
      title: 'Office Hours - Days (ES)',
      type: 'string',
    }),
    defineField({
      name: 'officeHoursTime',
      title: 'Office Hours - Time',
      description: 'Example: 9:00 AM - 6:00 PM',
      type: 'string',
    }),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
    }),
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
  },
})