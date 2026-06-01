// src/collections/Announcements.ts

import { CollectionConfig } from 'payload'

export const Announcements: CollectionConfig = {
  slug: 'announcements',

  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,   
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },

    {
      name: 'message',
      type: 'textarea',
      required: true,
    },

    {
      name: 'audience',
      type: 'select',
      hasMany: true,
      options: [
        'Teachers',
        'Students',
        'Parents',
        'Office',
      ],
    },

    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'publishedBy',
      type: 'relationship',
      relationTo: 'users',
       admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'publishDate',
      type: 'date',
       admin: {
          position: 'sidebar',
      },
    },
  ],
}