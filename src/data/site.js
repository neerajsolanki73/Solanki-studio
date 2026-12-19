// Single place for brand and contact details. Confirm every one of them before launch.
// The WhatsApp number is a placeholder from a range reserved for fiction.
export const site = {
  name: 'SOLANKI Studio',
  description:
    'Spaces that inspire, design that lasts. SOLANKI Studio designs luxury homes, workplaces and hotels around natural light, honest materials and the way people live.',
  email: 'example@solankis.com',
  phone: '+91 98765 43210',
  whatsapp: '447700900142',
  city: 'New York',
  // Shown in the footer only. The other pages use the city and address.
  footerLocation: 'Indore, India',
  address: ['New York, NY', 'United States'],
  tagline: 'Design. Inspire. Transform.',
  // Search text for the map on the contact page. Set to '' to hide the map link.
  mapQuery: 'New York, NY',
  timeZone: 'America/New_York',
  hours: ['Monday to Friday', '9:00 to 18:00'],
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  ],
}

// While true, ratings and reviews carry a visible "sample" note.
export const sampleContent = true

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
]

export const whatsappLink = (message = 'Hello SOLANKI Studio, I would like to talk about a project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
