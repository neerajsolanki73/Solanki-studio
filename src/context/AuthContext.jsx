import { createContext, useContext, useMemo, useState } from 'react'
import { db, useCollection } from '@/utils/store'

/*
 * DEMO AUTHENTICATION. Accounts live in this browser, and anyone with access to it can
 * read or change them. It shows how the portal behaves; it does not protect real data.
 * Replace login, register and logout with calls to a server before real use.
 */
const AuthContext = createContext(null)
const SESSION = 'solanki.session'

const toHex = (buffer) => Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')

async function hashPassword(password, salt) {
  if (!crypto.subtle) throw new Error('Accounts need a secure address: https or localhost.')
  const bytes = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits'])
  return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes.encode(salt), iterations: 100_000 }, key, 256))
}

const readSession = () => {
  try {
    return localStorage.getItem(SESSION)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const users = useCollection('users')
  const [userId, setUserId] = useState(readSession)
  const user = users.find((u) => u.id === userId && u.active) ?? null

  const value = useMemo(() => {
    const startSession = (id) => {
      try {
        localStorage.setItem(SESSION, id)
      } catch {
        // Still logged in until the page is closed.
      }
      setUserId(id)
    }

    return {
      user,
      async login({ email, password }) {
        const found = db.list('users').find((u) => u.email === email.trim().toLowerCase())
        const matches = found && (found.demoPassword ? found.demoPassword === password : found.hash === (await hashPassword(password, found.salt)))
        if (!matches) throw new Error('The email or password is not correct.')
        if (!found.active) throw new Error('This account is paused. Please contact the studio.')
        startSession(found.id)
        return found
      },
      async register({ name, email, phone, country, password }) {
        const address = email.trim().toLowerCase()
        if (db.list('users').some((u) => u.email === address)) throw new Error('An account with this email already exists. Log in instead.')
        const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
        const hash = await hashPassword(password, salt)
        const created = db.create('users', { role: 'client', name, email: address, phone, country, active: true, salt, hash })
        startSession(created.id)
        return created
      },
      logout() {
        try {
          localStorage.removeItem(SESSION)
        } catch {
          // Nothing was stored.
        }
        setUserId(null)
      },
    }
  }, [user])

  return <AuthContext value={value}>{children}</AuthContext>
}

export const useAuth = () => useContext(AuthContext)
