import React, { createContext, useContext, useEffect, useState } from 'react'
import { db, DbUser } from '@/lib/db'
import { hashPassword, verifyPassword } from '@/lib/encryption'

type UserSession = {
  userId: string
  name?: string
  email: string
  settings: any
}

interface AuthContextType {
  session: UserSession | null
  loading: boolean
  signUp: (email: string, password: string, name?: string) => Promise<void>
  logIn: (email: string, password: string) => Promise<void>
  logOut: () => Promise<void>
  updateSettings: (settings: any) => Promise<void>
  addJournal: (entry: any) => Promise<void>
  listJournals: () => Promise<any[]>
  addAssessment: (data: any) => Promise<void>
  listAssessments: () => Promise<any[]>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = () => {
      setLoading(true)
      try {
        const user = db.auth.getSession()
        if (user) {
          setSession({
            userId: user.id,
            email: user.email,
            name: user.name,
            settings: user.settings
          })
        }
      } catch (err) {
        console.error('Local auth initialization error:', err)
      } finally {
        setLoading(false)
      }
    }

    init()
  }, [])

  const signUp = async (email: string, password: string, name?: string) => {
    const passwordHash = hashPassword(password)
    const userId = `user_${Math.random().toString(36).substr(2, 9)}`
    
    const newUser: DbUser = {
      id: userId,
      email,
      passwordHash,
      name: name || 'User',
      settings: { theme: 'dark', notifications: true },
      createdAt: new Date().toISOString()
    }

    db.users.create(newUser)
    db.auth.setSession(userId)
    
    setSession({ 
      userId, 
      email, 
      name: newUser.name, 
      settings: newUser.settings 
    })
  }

  const logIn = async (email: string, password: string) => {
    const user = db.users.findByEmail(email)
    if (!user) throw new Error('Invalid email or password')

    const isValid = verifyPassword(password, user.passwordHash)
    if (!isValid) throw new Error('Invalid email or password')

    db.auth.setSession(user.id)
    setSession({
      userId: user.id,
      email: user.email,
      name: user.name,
      settings: user.settings
    })
  }

  const logOut = async () => {
    db.auth.clearSession()
    setSession(null)
  }

  const updateSettings = async (settings: any) => {
    if (!session) return
    const updatedUser = db.users.update(session.userId, { settings })
    setSession({ ...session, settings: updatedUser.settings })
  }

  const addJournal = async (entry: any) => {
    if (!session) throw new Error('User not authenticated')
    db.journals.insert({
      id: `journal_${Date.now()}`,
      user_id: session.userId,
      timestamp: new Date().toISOString(),
      mood_rating: entry.moodRating,
      mood: entry.mood,
      content: entry.content,
      tags: entry.tags || [],
      encrypted: !!entry.encrypted,
    })
  }

  const listJournals = async () => {
    if (!session) return []
    return db.journals.listByUser(session.userId)
  }

  const addAssessment = async (data: any) => {
    if (!session) throw new Error('User not authenticated')
    db.assessments.insert({
      id: `assess_${Date.now()}`,
      user_id: session.userId,
      timestamp: new Date().toISOString(),
      responses: data.responses,
      result: data.result
    })
  }

  const listAssessments = async () => {
    if (!session) return []
    return db.assessments.listByUser(session.userId)
  }

  return (
    <AuthContext.Provider value={{ 
      session, 
      loading, 
      signUp, 
      logIn, 
      logOut, 
      updateSettings, 
      addJournal, 
      listJournals, 
      addAssessment, 
      listAssessments 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
