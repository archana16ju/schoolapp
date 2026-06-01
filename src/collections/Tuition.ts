// src/collections/Tuition.ts

import { CollectionConfig } from 'payload'

export const Tuition: CollectionConfig = {
  slug: 'tuition',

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
      name: 'teacher',
      type: 'relationship',
      relationTo: 'users',
    },

    {
      name: 'className',
      type: 'text',
    },

    {
      name: 'scheduleDate',
      type: 'date',
    },

    {
      name: 'startTime',
      type: 'text',
    },

    {
      name: 'endTime',
      type: 'text',
    },

    {
      name: 'meetingLink',
      type: 'text',
      admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'notes',
      type: 'textarea',
      admin: {
          position: 'sidebar',
     },
    },
  ],
}