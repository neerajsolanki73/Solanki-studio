import { SQFT_PER_SQM, baseSplit, budgetTiers, completePackage, designStyles, extras, range, roomTypes } from '@/data/pricing'

const find = (list, label) => list.find((item) => item.label === label) ?? list[0]
const round = (n) => Math.round(n / 50) * 50
export const usd = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

const LIMITS = { min: 40, max: 50_000 } // square feet

export const defaultSelection = { room: 'Living Room', style: 'Modern', area: '750', unit: 'sq ft', tier: 'Premium', options: [], complete: false }

const toSqft = ({ area, unit }) => (unit === 'm²' ? Number(area) * SQFT_PER_SQM : Number(area))

export function areaError(selection) {
  const sqft = toSqft(selection)
  if (!Number.isFinite(sqft) || sqft <= 0) return 'Enter the area as a number.'
  if (sqft < LIMITS.min || sqft > LIMITS.max) {
    return selection.unit === 'm²' ? 'Enter an area between 4 and 4,645 m².' : 'Enter an area between 40 and 50,000 sq ft.'
  }
  return ''
}

/** Approximate cost range with a breakdown. The lines always add up to the totals. */
export function estimate(selection) {
  const sqft = toSqft(selection)
  const tier = find(budgetTiers, selection.tier).factor
  const base = find(roomTypes, selection.room).rate * find(designStyles, selection.style).factor * tier * sqft
  const chosen = selection.complete ? extras : extras.filter((e) => selection.options.includes(e.label))

  const costs = [
    ...baseSplit.map((line) => ({ label: line.label, cost: base * line.share })),
    ...chosen.map((e) => ({ label: e.label, cost: (e.fixed ?? e.rate * sqft) * tier })),
  ]
  const lines = costs.map(({ label, cost }) => ({ label, low: round(cost * range.low), high: round(cost * range.high) }))

  if (selection.complete) {
    const saving = (key) => -round(lines.slice(baseSplit.length).reduce((total, line) => total + line[key], 0) * completePackage.discount)
    lines.push({ label: `Package saving (${Math.round(completePackage.discount * 100)}%)`, low: saving('low'), high: saving('high') })
  }
  return {
    lines,
    low: lines.reduce((total, line) => total + line.low, 0),
    high: lines.reduce((total, line) => total + line.high, 0),
  }
}

/** The booking form asks for a budget band; pick the one the estimate falls in. */
export function budgetBand(high) {
  if (high < 100_000) return 'Under $100k'
  if (high < 250_000) return '$100k to $250k'
  if (high < 750_000) return '$250k to $750k'
  if (high < 2_000_000) return '$750k to $2m'
  return 'Above $2m'
}
