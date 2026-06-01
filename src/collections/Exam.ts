// src/collections/Exam.ts

import { CollectionConfig } from 'payload'

export const Exam: CollectionConfig = {
  slug: 'exam',

  admin: {
    useAsTitle: 'examName',
  },

  fields: [
    {
      name: 'examName',
      type: 'text',
      required: true,
    },

    {
      name: 'examType',
      type: 'select',
      options: [
        'Online',
        'Offline',
      ],
    },

    {
      name: 'subject',
      type: 'text',
    },

    {
      name: 'className',
      type: 'text',
    },

    {
      name: 'examDate',
      type: 'date',
    },

    {
      name: 'startTime',
      type: 'text',
    },

    {
      name: 'duration',
      type: 'text',
    },

    {
      name: 'totalMarks',
      type: 'number',
    },

    {
      name: 'instructions',
      type: 'textarea',
      admin: {
          position: 'sidebar',
     },
    },
  ],
}