import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

// index.html sets the attribute before first paint, so the page never flashes.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171512' : '#f7f3ed')
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('solanki.theme', next)
    } catch {
      // The choice simply lasts for this visit.
    }
  }

  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>
}

export const useTheme = () => useContext(ThemeContext)
