// src/collections/StudyMaterials.ts

import { CollectionConfig } from 'payload'

export const StudyMaterials: CollectionConfig = {
  slug: 'study-materials',

  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },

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
      name: 'section',
      type: 'text',
    },

    {
      name: 'description',
      type: 'textarea',
    },

    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
          position: 'sidebar',
     },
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