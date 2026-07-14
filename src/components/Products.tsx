import AppCard from './AppCard'
import { apps } from '../data/apps'
import { Link } from 'react-router-dom'

export default function Products() {
  const featured = apps.slice(0, 3)

  return (
    <section id="produtos" style={{ background: '#F8FAFC', paddingTop: 80, paddingBottom: 100 }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.18)',
            borderRadius: 100, padding: '5px 14px', marginBottom: 16,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: '#6366F1' }}>
              EM DESTAQUE
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 46px)',
            fontWeight: 900, letterSpacing: -1.5, color: '#0F172A',
            margin: '0 auto 14px', lineHeight: 1.1,
          }}>
            Apps que as pessoas
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #6366F1, #A855F7)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              realmente usam.
            </span>
          </h2>
          <p style={{ fontSize: 16, color: '#64748B', maxWidth: 420, margin: '0 auto', lineHeight: 1.65 }}>
            Cada produto nasce de uma dor real. Construímos com obsessão por detalhe e experiência.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {featured.map((app) => <AppCard key={app.id} app={app} />)}
        </div>

        {/* See all */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link
            to="/projetos"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              border: '1.5px solid rgba(99,102,241,0.3)',
              color: '#6366F1', fontWeight: 700, fontSize: 14,
              padding: '12px 28px', borderRadius: 100,
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'rgba(99,102,241,0.06)'; el.style.borderColor = '#6366F1' }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = 'transparent'; el.style.borderColor = 'rgba(99,102,241,0.3)' }}
          >
            Ver todos os projetos
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}