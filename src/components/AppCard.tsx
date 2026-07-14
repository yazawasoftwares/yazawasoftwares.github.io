import type { App } from '../data/apps'

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path
            d="M6 1l1.35 2.74 3.02.44-2.19 2.13.52 3.02L6 7.94 3.3 9.33l.52-3.02L1.63 4.18l3.02-.44L6 1z"
            fill={i <= Math.floor(rating) ? '#FBBF24' : '#E2E8F0'}
          />
        </svg>
      ))}
      <span style={{ fontSize: 11, color: '#94A3B8', marginLeft: 3, fontWeight: 600 }}>{rating}</span>
    </div>
  )
}

export default function AppCard({ app, ...props }: { app: App, [key: string]: any }) {
  return (
    <div
      {...props}
      style={{
        background: '#FFFFFF',
        borderRadius: 24,
        padding: 28,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 12px 40px rgba(99,102,241,0.07)',
        border: '1px solid rgba(99,102,241,0.09)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        display: 'flex', flexDirection: 'column', gap: 18,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(-6px)'
        el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06), 0 24px 60px rgba(99,102,241,0.14)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04), 0 12px 40px rgba(99,102,241,0.07)'
      }}
    >
      {/* Icon + category */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div
          style={{
            width: 60, height: 60, borderRadius: 18,
            background: app.iconImage ? 'transparent' : app.gradient,
            overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 16px rgba(99,102,241,0.2)',
          }}
        >
          {app.iconImage
            ? <img src={app.iconImage} alt={app.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <span style={{ fontSize: 28 }}>{app.icon}</span>
          }
        </div>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: 0.3,
          color: '#6366F1', background: 'rgba(99,102,241,0.08)',
          padding: '4px 11px', borderRadius: 100,
        }}>
          {app.category}
        </span>
      </div>

      {/* Name & tagline */}
      <div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', margin: '0 0 4px', letterSpacing: -0.4 }}>
          {app.name}
        </h3>
        <p style={{ fontSize: 13, color: '#6366F1', fontWeight: 600, margin: 0 }}>
          {app.tagline}
        </p>
      </div>

      {/* Description */}
      <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.65, margin: 0 }}>
        {app.description}
      </p>

      {/* Stats + CTAs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Stars rating={app.rating} />
          <span style={{ fontSize: 11, color: '#94A3B8', fontWeight: 500 }}>{app.downloads} downloads</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {app.websiteUrl && (
            <a
              href={app.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Website"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 38, height: 38,
                background: '#F1F5F9',
                borderRadius: 12,
                textDecoration: 'none', fontSize: 17,
                transition: 'all 0.2s',
                border: '1px solid #E2E8F0',
                color: '#64748B'
              }}
              onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'rgba(99,102,241,0.1)'; el.style.borderColor = '#6366F1'; el.style.color = '#6366F1' }}
              onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = '#F1F5F9'; el.style.borderColor = '#E2E8F0'; el.style.color = '#64748B' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </a>
          )}
          {app.playStoreUrl && (
            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: '#0F172A',
                color: '#fff', fontWeight: 700, fontSize: 12,
                padding: '0 14px', height: 38, borderRadius: 12,
                textDecoration: 'none', transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'linear-gradient(135deg, #6366F1, #A855F7)'; el.style.transform = 'scale(1.03)' }}
              onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = '#0F172A'; el.style.transform = 'scale(1)' }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.73a2.5 2.5 0 002.7-.27l.1-.08 9.54-9.54-3.36-3.36L3.18 23.73zM20.5 10.08l-2.36-1.36-3.78 3.78 3.78 3.77 2.38-1.38A2.5 2.5 0 0020.5 10.08zM1.04 1.02A2.5 2.5 0 000 3.28v17.44a2.5 2.5 0 001.04 2.26L1.14 23l9.78-9.78v-.23L1.14 3.22l-.1-.2zm10.88 10.15l-9.78-9.78.1.2 9.68 9.58z"/>
              </svg>
              Play Store
            </a>
          )}
        </div>
      </div>
    </div>
  )
}