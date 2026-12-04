import { AuthProvider, useAuth } from './AuthContext'
import AuthPage from './AuthPage'
import HomePage from './HomePage'

function Gate() {
  const { ready, session } = useAuth()

  if (!ready) {
    return (
      <div className="auth-screen">
        <p className="auth-loading">جارٍ التحميل…</p>
      </div>
    )
  }

  // Content stays fully hidden from anyone not signed in.
  if (!session) {
    return <AuthPage />
  }

  return <HomePage />
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  )
}
