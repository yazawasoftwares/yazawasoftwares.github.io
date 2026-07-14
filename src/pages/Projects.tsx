import AppCard from '../components/AppCard'
import { apps } from '../data/apps'
import { Link } from 'react-router-dom'

const categories = ['Todos', ...Array.from(new Set(apps.map((a) => a.category)))]

import { useState } from 'react'

export default function Projects() {
  const [active, setActive] = useState('Todos')
  const filtered = active === 'Todos' ? apps : apps.filter((a) => a.category === active)

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      {/* Minimal header */}
      <header style={{
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(99,102,241,0.08)',
        padding: '0 28px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 60%, #EC4899 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99,102,241,0.3)',
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 16 }}>Y</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 15, color: '#0F172A', letterSpacing: -0.3 }}>
            Yazawa Softwares
          </span>
        </Link>
        <Link
          to="/"
          style={{
            fontSize: 13, fontWeight: 600, color: '#6366F1',
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5,
          }}
        >
          ← Voltar ao site
        </Link>
      </header>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #1a1040 50%, #1e0a3c 100%)',
        padding: '72px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '30%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }} />
        <div style={{ position: 'relative', maxWidth: 600, margin: '0 auto' }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900,
            color: '#fff', letterSpacing: -2, lineHeight: 1.1, margin: '0 0 16px',
          }}>
            Todos os{' '}
            <span style={{
              background: 'linear-gradient(90deg, #a5b4fc, #c084fc, #f472b6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>projetos</span>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', margin: 0, lineHeight: 1.65 }}>
            O portfólio completo do estúdio — aplicativos mobile, ferramentas web e experimentos.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ maxWidth: 1140, margin: '0 auto', padding: '40px 24px 0' }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '8px 18px', borderRadius: 100,
                border: active === cat ? '1.5px solid #6366F1' : '1.5px solid #E2E8F0',
                background: active === cat ? '#6366F1' : '#FFFFFF',
                color: active === cat ? '#fff' : '#64748B',
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
                fontFamily: 'inherit', transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section style={{ maxWidth: 1140, margin: '0 auto', padding: '32px 24px 100px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {filtered.map((app) => <AppCard key={app.id} app={app} />)}
        </div>
      </section>

      <footer style={{
        background: '#0F172A', color: 'rgba(255,255,255,0.4)',
        padding: '28px 24px', textAlign: 'center', fontSize: 13,
      }}>
        © {new Date().getFullYear()} Yazawa Softwares · <Link to="/privacidade" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Privacidade</Link>
      </footer>
    </div>
  )
}
