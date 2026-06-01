// src/collections/Attendance.ts

import { CollectionConfig } from 'payload'

export const Attendance: CollectionConfig = {
  slug: 'attendance',

  admin: {
    useAsTitle: 'className',
    defaultColumns: [
      'studentName',
      'className',
      'date',
      'status',
    ],
  },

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
      name: 'student',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },

    {
      name: 'rollNumber',
      type: 'text',
    },

    {
      name: 'date',
      type: 'date',
      required: true,
    },

    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'present',
      options: [
        {
          label: 'Present',
          value: 'present',
        },
        {
          label: 'Absent',
          value: 'absent',
        },
        {
          label: 'Late',
          value: 'late',
        },
        {
          label: 'Half Day',
          value: 'half-day',
        },
      ],
    },

    {
      name: 'remarks',
      type: 'textarea',
    },

    {
      name: 'markedBy',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: {
          position: 'sidebar',
     },
    },

    {
      name: 'attendanceType',
      type: 'select',
      defaultValue: 'daily',
      options: [
        {
          label: 'Daily Attendance',
          value: 'daily',
        },
        {
          label: 'Period Attendance',
          value: 'period',
        },
      ],
    },

    {
      name: 'period',
      type: 'number',
    },

    {
      name: 'subject',
      type: 'text',
    },

    {
      name: 'checkInTime',
      type: 'text',
    },

    {
      name: 'checkOutTime',
      type: 'text',
    },

    {
      name: 'parentNotified',
      type: 'checkbox',
      defaultValue: false,
      admin: {
          position: 'sidebar',
     },
    },
  ],
}