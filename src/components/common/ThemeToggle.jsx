import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const icon = 'size-[1.15rem] transition-colors duration-300'
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark theme" onClick={toggle} className={`flex min-h-11 items-center gap-2 px-2 ${className}`}>
      <Sun aria-hidden="true" strokeWidth={1.7} className={`${icon} ${dark ? 'opacity-60' : 'text-gold'}`} />
      <Moon aria-hidden="true" strokeWidth={1.7} className={`${icon} ${dark ? 'fill-current text-gold' : 'opacity-60'}`} />
    </button>
  )
}
