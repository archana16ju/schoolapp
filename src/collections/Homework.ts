// src/collections/Homework.ts

import { CollectionConfig } from 'payload'

export const Homework: CollectionConfig = {
  slug: 'homework',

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
      required: true,
    },

    {
      name: 'dueDate',
      type: 'date',
      required: true,
    },

    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: {
          position: 'sidebar',
     },
    },
  ],
}