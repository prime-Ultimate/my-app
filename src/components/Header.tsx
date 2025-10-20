import logoutIcon from '../assets/login-icon.png'

type NavKey = 'home' | 'login' | 'about' | 'history' | 'contact'

export default function Header({
  active = 'home',
  onNavigate,
  user,
  onLogout,
}: {
  active?: NavKey
  onNavigate?: (k: NavKey) => void
  user?: { id: string; email: string; firstName?: string } | null
  onLogout?: () => void
}) {
  const nav = [
    { key: 'home', label: 'Home' },
    { key: 'login', label: 'Login' },
    { key: 'about', label: 'About' },
    { key: 'history', label: 'History' },
    { key: 'contact', label: 'Contact' },
  ] as const

  return (
    <header className="site-header">
      <div className="brand-row">
        <img src="/parks-logo.png" alt="Parks Waste Management" className="brand-logo" />
        <div className="brand">
          Parks Waste
          <div className="brand-sub">Management System</div>
        </div>
      </div>
      <nav className="site-nav">
        {nav.map((n) => (
          <button
            key={n.key}
            className={"nav-item" + (n.key === active ? ' active' : '')}
            onClick={() => onNavigate && onNavigate(n.key as NavKey)}
          >
            {n.label}
          </button>
        ))}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 700 }}>{user.firstName || user.email}</span>
            <button className="icon-btn" onClick={() => onLogout && onLogout()} title="Logout" aria-label="Logout">
              <img src={logoutIcon} alt="" />
            </button>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
