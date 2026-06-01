// src/collections/Fees.ts

import { CollectionConfig } from 'payload'

export const Fees: CollectionConfig = {
  slug: 'fees',

  admin: {
    useAsTitle: 'receiptNumber',
  },

  fields: [
    {
      name: 'student',
      type: 'relationship',
      relationTo: 'users',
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
      name: 'feeType',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Academic Fee',
          value: 'academic',
        },
        {
          label: 'Transport Fee',
          value: 'transport',
        },
        {
          label: 'Exam Fee',
          value: 'exam',
        },
        {
          label: 'Tuition Fee',
          value: 'tuition',
        },
        {
          label: 'Registration Fee',
          value: 'registration',
        },
        {
          label: 'Term Fees',
          value: 'term',
        },
        {
          label: 'Book Fees',
          value: 'book',
        },
        {
          label: 'Lab Fee',
          value: 'lab',
        },
        {
          label: 'Library  Fee',
          value: 'library ',
        },
        {
          label: 'Sports Fee',
          value: 'sports',
        },
         {
          label: 'Maintenance  Fee',
          value: 'maintenance ',
        },
         {
          label: 'Cultural Fee',
          value: 'cultural',
        },
         {
          label: 'Fine and Penalty  Fee',
          value: 'fine and penalty ',
        },
        {
          label: 'Annual Medical Fee',
          value: 'annual medical',
        },
      ],
    },

    {
      name: 'totalAmount',
      type: 'number',
      required: true,
    },

    {
      name: 'paidAmount',
      type: 'number',
      defaultValue: 0,
    },

    {
      name: 'dueAmount',
      type: 'number',
    },

    {
      name: 'paymentStatus',
      type: 'select',
      defaultValue: 'pending',
      admin: {
          position: 'sidebar',
     },
      options: [
        {
          label: 'Paid',
          value: 'paid',
        },
        {
          label: 'Pending',
          value: 'pending',
        },
        {
          label: 'Partial',
          value: 'partial',
        },
      ],
    },

    {
      name: 'receiptNumber',
      type: 'text',
      required: true,
      admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'paymentDate',
      type: 'date',
      admin: {
          position: 'sidebar',
     },
    },
  ],
}