import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Attendance } from './collections/Attendance'
import { Fees } from './collections/Fees'
import { Homework } from './collections/Homework'
import { StudyMaterials } from './collections/StudyMaterials'
import { Tuition } from './collections/Tuition'
import { Timetable } from './collections/Timetable'
import { Announcements } from './collections/Announcements'
import { Syllabus } from './collections/Syllabus'
import { Exam } from './collections/Exam'
import { Messages } from './collections/Messages'


const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users, 
    Media,
    Attendance,
    Fees,
    Homework,
    StudyMaterials,
    Tuition,
    Timetable,
    Announcements,
    Syllabus,
    Exam,
    Messages,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [],
})
