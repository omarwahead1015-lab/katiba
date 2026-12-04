import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { supabase } from './lib/supabase'
import type { Session } from '@supabase/supabase-js'

type AuthState = {
  ready: boolean
  session: Session | null
}

const AuthContext = createContext<AuthState>({ ready: false, session: null })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setReady(true)
    })

    return () => {
      sub.subscription.unsubscribe()
    }
  }, [])

  return <AuthContext.Provider value={{ ready, session }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
