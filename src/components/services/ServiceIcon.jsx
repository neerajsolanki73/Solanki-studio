import { Armchair, Box, Building2, DraftingCompass, Gem, House, KeyRound, Lamp, Palette, Scaling, Sofa, TreePalm } from 'lucide-react'

// Services store an icon name, so an admin can choose one from this list.
const icons = { House, Building2, Gem, DraftingCompass, Scaling, Armchair, Box, KeyRound, Sofa, Lamp, Palette, TreePalm }
export const iconNames = Object.keys(icons)

export default function ServiceIcon({ name, className = 'size-8 text-gold' }) {
  const Icon = icons[name] ?? House
  return <Icon aria-hidden="true" strokeWidth={1.3} className={className} />
}
