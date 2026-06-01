// src/collections/Syllabus.ts

import { CollectionConfig } from 'payload'

export const Syllabus: CollectionConfig = {
  slug: 'syllabus',

  labels: {
    singular: 'Syllabus',
    plural: 'Syllabus',
  },

  admin: {
    useAsTitle: 'subject',
  },

  fields: [
    {
      name: 'subject',
      type: 'text',
      required: true,
    },

    {
      name: 'className',
      type: 'text',
      required: true,
    },

    {
      name: 'chapters',
      type: 'array',
      fields: [
        {
          name: 'chapterTitle',
          type: 'text',
        },

        {
          name: 'description',
          type: 'textarea',
        },
          {
          name: 'materials',
          label: 'Add Materials',

          type: 'upload',

          relationTo: 'media',
        },
      ],
    },

    {
      name: 'uploadedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
          position: 'sidebar',
     },
    },
  ],
}