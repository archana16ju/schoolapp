// src/collections/Messages.ts

import { CollectionConfig } from 'payload'

export const Messages: CollectionConfig = {
  slug: 'messages',

  admin: {
    useAsTitle: 'message',
  },

  fields: [
    {
      name: 'sender',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },

    {
      name: 'receiver',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },

    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'attachment',
      type: 'upload',
      admin: {
          position: 'sidebar',
     },
      relationTo: 'media',
    },

    {
      name: 'isSeen',
      type: 'checkbox',
      defaultValue: false,
      admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'sentAt',
      type: 'date',
      defaultValue: () => new Date(),
      admin: {
          position: 'sidebar',
     },
    },
  ],
}