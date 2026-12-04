import { useState } from 'react'
import { supabase } from './lib/supabase'
import { useAuth } from './AuthContext'

type Tab = 'home' | 'lessons' | 'rooms'

const LESSONS = [
  { id: 1, title: 'مقدمة في المنصة', duration: '10 دقائق', level: 'مبتدئ' },
  { id: 2, title: 'أساسيات العمل التفاعلي', duration: '18 دقيقة', level: 'مبتدئ' },
  { id: 3, title: 'العمل الجماعي في الغرف', duration: '25 دقيقة', level: 'متوسط' },
  { id: 4, title: 'مهارات متقدمة', duration: '32 دقيقة', level: 'متقدم' },
]

const ROOMS = [
  { id: 1, name: 'الغرفة العامة', members: 12, open: true },
  { id: 2, name: 'غرفة المبتدئين', members: 7, open: true },
  { id: 3, name: 'غرفة المتقدمين', members: 4, open: true },
]

export default function HomePage() {
  const { session } = useAuth()
  const [tab, setTab] = useState<Tab>('home')

  const email = session?.user.email ?? ''

  async function handleSignOut() {
    await supabase.auth.signOut()
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-title">منصة التعلم</span>
          <div className="app-user">
            <span className="app-email" dir="ltr">{email}</span>
            <button className="btn-ghost" onClick={handleSignOut}>خروج</button>
          </div>
        </div>
        <nav className="app-nav">
          <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>الرئيسية</button>
          <button className={tab === 'lessons' ? 'active' : ''} onClick={() => setTab('lessons')}>الدروس</button>
          <button className={tab === 'rooms' ? 'active' : ''} onClick={() => setTab('rooms')}>الغرف</button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'home' && (
          <section className="card">
            <h2>أهلاً بك</h2>
            <p>تم تسجيل دخولك بنجاح. يمكنك الآن الوصول إلى الدروس والغرف التفاعلية.</p>
            <div className="home-actions">
              <button onClick={() => setTab('lessons')}>استعراض الدروس</button>
              <button onClick={() => setTab('rooms')} className="secondary">الدخول إلى الغرف</button>
            </div>
          </section>
        )}

        {tab === 'lessons' && (
          <section>
            <h2 className="section-title">الدروس</h2>
            <ul className="item-list">
              {LESSONS.map((lesson) => (
                <li key={lesson.id} className="card item">
                  <div>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.duration} · {lesson.level}</p>
                  </div>
                  <span className="badge">متاح</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === 'rooms' && (
          <section>
            <h2 className="section-title">الغرف</h2>
            <ul className="item-list">
              {ROOMS.map((room) => (
                <li key={room.id} className="card item">
                  <div>
                    <h3>{room.name}</h3>
                    <p>{room.members} عضواً متصلاً</p>
                  </div>
                  <button>دخول</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  )
}
