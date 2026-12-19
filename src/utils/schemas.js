import { z } from 'zod'

export const projectTypes = ['Residential interior', 'Commercial interior', 'Luxury villa', 'Hospitality', 'Architecture or new build', 'Space planning', 'Furniture and styling', '3D visualization', 'Turnkey project']
export const budgets = ['Under $100k', '$100k to $250k', '$250k to $750k', '$750k to $2m', 'Above $2m', 'Not sure yet']
export const timelines = ['As soon as possible', 'Within 3 months', '3 to 6 months', '6 to 12 months', 'Just exploring']
export const countries = ['Australia', 'Canada', 'France', 'Germany', 'India', 'Italy', 'Netherlands', 'Saudi Arabia', 'Singapore', 'Spain', 'Switzerland', 'United Arab Emirates', 'United Kingdom', 'United States', 'Other']

const text = (min, message) => z.string().trim().min(min, message)
const name = text(2, 'Enter your full name.')
const email = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Use the format name@example.com.')
const phone = z
  .string()
  .trim()
  .min(1, 'Enter a phone number with its country code.')
  .refine((v) => {
    const digits = v.replace(/\D/g, '').length
    return /^\+?[\d\s().-]+$/.test(v) && digits >= 7 && digits <= 15
  }, 'Enter 7 to 15 digits, for example +1 212 555 0142.')
const password = z.string().min(8, 'Use at least 8 characters.').regex(/\d/, 'Include at least one number.')

export const inquirySchema = z.object({
  name,
  email,
  phone,
  projectType: text(1, 'Choose a project type.'),
  location: text(2, 'Enter the city or region of the project.'),
  budget: text(1, 'Choose a range. "Not sure yet" is fine.'),
  timeline: text(1, 'Choose a timeline.'),
  message: text(20, 'Tell us a little more, at least 20 characters.'),
})

export const bookingSchema = z.object({
  name,
  email,
  phone,
  country: text(1, 'Choose your country.'),
  projectType: text(1, 'Choose a project type.'),
  location: text(2, 'Enter the city or address of the property.'),
  area: z.string().trim().min(1, 'Enter the project area.').refine((v) => Number(v) > 0 && Number(v) <= 1_000_000, 'Enter the area as a number.'),
  areaUnit: z.string(),
  budget: text(1, 'Choose a range. "Not sure yet" is fine.'),
  style: text(1, 'Choose a design style.'),
  date: text(1, 'Choose a date.'),
  time: text(1, 'Choose a time.'),
  description: text(20, 'Describe the project in at least 20 characters.'),
})

export const loginSchema = z.object({ email, password: z.string().min(1, 'Enter your password.') })

export const registerSchema = z
  .object({ name, email, phone, country: text(1, 'Choose your country.'), password, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'The passwords do not match.' })

export const profileSchema = z.object({ name, phone, country: text(1, 'Choose your country.') })
export const newsletterSchema = z.object({ email })
