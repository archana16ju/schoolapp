// src/collections/Timetable.ts

import { CollectionConfig } from 'payload'

export const Timetable: CollectionConfig = {
  slug: 'timetable',

  fields: [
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
      name: 'day',
      type: 'select',
      required: true,
      options: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
    },

    {
      name: 'period',
      type: 'number',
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
      name: 'startTime',
      type: 'text',
    },

    {
      name: 'endTime',
      type: 'text',
    },
  ],
}