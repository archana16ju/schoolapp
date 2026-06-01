// src/collections/Users.ts

import { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,

  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },

    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'student',
      options: [
        {
          label: 'Office',
          value: 'office',
        },
        {
          label: 'Teacher',
          value: 'teacher',
        },
        {
          label: 'Parent',
          value: 'parent',
        },
        {
          label: 'Student',
          value: 'student',
        },
      ],
    },

    {
      name: 'phone',
      type: 'text',
    },

    {
      name: 'profilePhoto',
      type: 'upload',
      admin: {
          position: 'sidebar',
     },
      relationTo: 'media',
    },

    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
          position: 'sidebar',
     },
    },
  ],
}