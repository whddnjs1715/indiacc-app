import { defineField, defineType } from 'sanity'

export const memberCompanyType = defineType({
  name: 'memberCompany',
  title: 'Member Company',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Company Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sector',
      title: 'Sector',
      type: 'string',
      options: {
        list: [
          { title: 'Construction', value: 'construction' },
          { title: 'Energy', value: 'energy' },
          { title: 'Entertainment', value: 'entertainment' },
          { title: 'Pharma & Medical', value: 'pharma' },
          { title: 'Retail', value: 'retail' },
          { title: 'IT / Telecommunications', value: 'it' },
          { title: 'Industry', value: 'industry' },
          { title: 'Real Estate', value: 'realestate' },
          { title: 'Institutions', value: 'institutions' },
          { title: 'Professional Services', value: 'professional' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Company Website URL',
      type: 'url',
    }),
    defineField({
      name: 'logo',
      title: 'Company Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'showOnMain',
      title: 'Show logo on main page slider',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'sector', media: 'logo' },
  },
})