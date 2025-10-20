import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import About from './pages/About'
import History from './pages/History'
import Contact from './pages/Contact'
import LoginModal from './components/LoginModal'

type NavKey = 'home' | 'login' | 'about' | 'history' | 'contact'

function App() {
  const [active, setActive] = useState<NavKey>('home')
  const [showLogin, setShowLogin] = useState(false)
  const [user, setUser] = useState<{ id: string; email: string; firstName?: string } | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const raw = localStorage.getItem('user')
    if (token && raw) {
      try {
        setUser(JSON.parse(raw))
      } catch {
        setUser(null)
      }
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <div id="root">
      <Header
        active={active}
        user={user}
        onLogout={handleLogout}
        onNavigate={(k) => {
          if (k === 'login') {
            setShowLogin(true)
          } else {
            setActive(k)
          }
        }}
      />
      {/* global watermark overlay (covers viewport via CSS) */}
      <div className="watermark-overlay" aria-hidden="true" />
      <section className="content">
        {active === 'home' && <Home />}
        {active === 'login' && <Login />}
        {active === 'about' && <About />}
        {active === 'history' && <History />}
        {active === 'contact' && <Contact />}
      </section>
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onAuthSuccess={(u, token) => {
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(u))
            setUser(u)
            setShowLogin(false)
          }}
        />
      )}
    </div>
  )
}

export default App
