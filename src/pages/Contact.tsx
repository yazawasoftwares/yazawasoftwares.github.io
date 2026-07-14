import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const channels = [
  { icon: '✉️', label: 'E-mail', value: 'contato@yazawa.dev', href: 'mailto:contato@yazawa.dev' },
  { icon: '🐦', label: 'Twitter / X', value: '@yazawadev', href: '#' },
  { icon: '💼', label: 'LinkedIn', value: 'Yazawa Softwares', href: '#' },
]

type FormState = 'idle' | 'sending' | 'sent'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<FormState>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending')
    setTimeout(() => setState('sent'), 1500)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px', borderRadius: 12,
    border: '1.5px solid #E2E8F0', background: '#F8FAFC',
    fontSize: 14, color: '#0F172A', fontFamily: 'inherit',
    outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        background: 'linear-gradient(135deg, #0f0c29 0%, #1a1040 50%, #1e0a3c 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-15%', right: '15%',
          width: 450, height: 450, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.45) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }} />
        <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)', borderRadius: 100,
            padding: '5px 16px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: 'rgba(255,255,255,0.7)' }}>CONTATO</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900,
            color: '#fff', letterSpacing: -2, lineHeight: 1.1, margin: '0 0 16px',
          }}>
            Vamos criar algo{' '}
            <span style={{
              background: 'linear-gradient(90deg, #a5b4fc, #c084fc, #f472b6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>incrível juntos.</span>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, margin: 0 }}>
            Tem uma ideia de produto, uma parceria em mente ou só quer dizer olá? A gente responde.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '72px 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
          {/* Form */}
          <div style={{
            background: '#FFFFFF', borderRadius: 24, padding: 36,
            boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 16px 48px rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.09)',
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', margin: '0 0 24px', letterSpacing: -0.4 }}>
              Envie uma mensagem
            </h2>

            {state === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', margin: '0 0 8px' }}>Mensagem enviada!</h3>
                <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Retornamos em até 48h.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748B', letterSpacing: 0.4, display: 'block', marginBottom: 7 }}>
                    NOME
                  </label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Seu nome completo" required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#6366F1'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)' }}
                    onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748B', letterSpacing: 0.4, display: 'block', marginBottom: 7 }}>
                    E-MAIL
                  </label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="seu@email.com" required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#6366F1'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)' }}
                    onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748B', letterSpacing: 0.4, display: 'block', marginBottom: 7 }}>
                    MENSAGEM
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Conte sobre seu projeto ou ideia..." required rows={5}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    onFocus={(e) => { e.target.style.borderColor = '#6366F1'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)' }}
                    onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <button
                  type="submit" disabled={state === 'sending'}
                  style={{
                    background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
                    color: '#fff', fontWeight: 700, fontSize: 14,
                    padding: '14px 24px', borderRadius: 12,
                    border: 'none', cursor: state === 'sending' ? 'not-allowed' : 'pointer',
                    opacity: state === 'sending' ? 0.75 : 1,
                    fontFamily: 'inherit', transition: 'all 0.2s',
                    boxShadow: '0 4px 16px rgba(99,102,241,0.32)',
                  }}
                >
                  {state === 'sending' ? 'Enviando...' : 'Enviar mensagem →'}
                </button>
              </form>
            )}
          </div>

          {/* Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'flex-start' }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', margin: '0 0 8px', letterSpacing: -0.4 }}>
              Outros canais
            </h2>
            {channels.map((c) => (
              <a
                key={c.label} href={c.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  background: '#FFFFFF', borderRadius: 16, padding: '18px 20px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 8px 24px rgba(99,102,241,0.07)',
                  border: '1px solid rgba(99,102,241,0.09)',
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.transform = 'translateX(4px)'; el.style.borderColor = 'rgba(99,102,241,0.25)' }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.transform = 'translateX(0)'; el.style.borderColor = 'rgba(99,102,241,0.09)' }}
              >
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#6366F1', letterSpacing: 0.5, marginBottom: 2 }}>{c.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>{c.value}</div>
                </div>
                <svg style={{ marginLeft: 'auto', color: '#CBD5E1' }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
