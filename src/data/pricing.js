// All demo pricing lives here, in US dollars. Change a number and every page follows.
export const SQFT_PER_SQM = 10.7639

export const roomTypes = [
  { label: 'Living Room', rate: 14 },
  { label: 'Bedroom', rate: 12 },
  { label: 'Kitchen', rate: 24 },
  { label: 'Bathroom', rate: 30 },
  { label: 'Full Apartment', rate: 17 },
  { label: 'Luxury Villa', rate: 22 },
  { label: 'Commercial Office', rate: 15 },
]

export const designStyles = [
  { label: 'Modern', factor: 1 },
  { label: 'Minimalist', factor: 0.95 },
  { label: 'Contemporary', factor: 1.05 },
  { label: 'Luxury', factor: 1.35 },
  { label: 'Scandinavian', factor: 0.95 },
  { label: 'Classic', factor: 1.15 },
]

export const budgetTiers = [
  { label: 'Standard', factor: 0.8 },
  { label: 'Premium', factor: 1 },
  { label: 'Luxury', factor: 1.6 },
]

// `rate` is per square foot. `fixed` is a flat price.
export const extras = [
  { label: 'Furniture', rate: 18 },
  { label: 'Lighting', rate: 5 },
  { label: 'False Ceiling', rate: 6 },
  { label: 'Flooring', rate: 9 },
  { label: 'Modular Kitchen', fixed: 9000 },
  { label: 'Custom Wardrobes', fixed: 5500 },
]
export const completePackage = { label: 'Complete Interior Package', discount: 0.12 }

// How the base price splits into lines, and how wide the range is around it.
export const baseSplit = [
  { label: 'Design and drawings', share: 0.3 },
  { label: 'Materials and site work', share: 0.55 },
  { label: 'Project management', share: 0.15 },
]
export const range = { low: 0.8, high: 1.35 }

export const packages = [
  {
    id: 'essential',
    name: 'Essential',
    price: 'From $2,400',
    unit: 'per room',
    summary: 'A clear plan you can carry out yourself or with your own contractor.',
    features: ['Basic design consultation', 'Space planning', 'Color selection', 'Concept design'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 'From $14',
    unit: 'per sq ft',
    highlighted: true,
    summary: 'The complete design of your interior, ready to build.',
    features: ['Complete interior design', '3D visualization', 'Furniture planning', 'Material selection', 'Lighting design'],
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 'From $45',
    unit: 'per sq ft',
    summary: 'We design it, build it, furnish it and hand you the keys.',
    features: ['Luxury turnkey solutions', 'Complete design planning', 'Premium materials', 'Custom furniture', 'Dedicated project manager', 'Full project coordination'],
  },
]

// Feature, then Essential / Premium / Signature. true, false or a short text.
export const comparison = [
  ['Design consultation', '1 session', '4 sessions', 'Unlimited'],
  ['Space planning', true, true, true],
  ['Color and concept design', true, true, true],
  ['3D visualization', false, '3 rooms', 'Every room'],
  ['Furniture planning', false, true, true],
  ['Material selection', false, true, 'Premium library'],
  ['Lighting design', false, true, true],
  ['Custom furniture', false, false, true],
  ['Dedicated project manager', false, false, true],
  ['Site coordination and handover', false, false, true],
  ['Revisions included', '1 round', '3 rounds', 'Until approved'],
]
