import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(99,102,241,0.08)',
        boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 28px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 60%, #EC4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 17, letterSpacing: -1 }}>Y</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 16, letterSpacing: -0.4, color: '#0F172A' }}>
            Yazawa Softwares
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map(({ label, to }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                style={{
                  fontSize: 14,
                  fontWeight: active ? 700 : 500,
                  color: active ? '#6366F1' : '#64748B',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  position: 'relative',
                }}
              >
                {label}
                {active && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: -4,
                      left: 0,
                      right: 0,
                      height: 2,
                      borderRadius: 1,
                      background: 'linear-gradient(90deg, #6366F1, #A855F7)',
                    }}
                  />
                )}
              </Link>
            )
          })}
        </div>

        {/* CTA - Agora usando o Link do React Router */}
        <Link
          to="/projetos"
          style={{
            background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 13,
            padding: '10px 22px',
            borderRadius: 100,
            textDecoration: 'none',
            letterSpacing: 0.2,
            transition: 'all 0.2s',
            boxShadow: '0 4px 16px rgba(99,102,241,0.32)',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.opacity = '0.88'
            el.style.transform = 'translateY(-1px)'
            el.style.boxShadow = '0 8px 24px rgba(99,102,241,0.42)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            el.style.boxShadow = '0 4px 16px rgba(99,102,241,0.32)'
          }}
        >
          Ver Produtos
        </Link>
      </div>
    </nav>
  )
}