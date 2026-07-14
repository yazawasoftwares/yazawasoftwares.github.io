import { Link } from 'react-router-dom'
import PhoneMockup from './PhoneMockup'

export default function Hero() {
  return (
    <section style={{ position: 'relative', overflow: 'visible', background: '#F8FAFC' }}>
      {/* Hero background */}
      <div
        style={{
          position: 'relative',
          minHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 120,
          paddingBottom: 200,
          overflow: 'hidden',
        }}
      >
        {/* Manchas de Gradiente Vibrante (Orbs) */}
        <div style={{
          position: 'absolute', top: '10%', left: '15%',
          width: 560, height: 560, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
          filter: 'blur(100px)',
          animation: 'orb1 14s ease-in-out infinite alternate',
        }} />
        <div style={{
          position: 'absolute', top: '20%', right: '10%',
          width: 480, height: 480, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)',
          filter: 'blur(90px)',
          animation: 'orb2 11s ease-in-out infinite alternate',
        }} />
        <div style={{
          position: 'absolute', bottom: '5%', left: '38%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'orb3 9s ease-in-out infinite alternate',
        }} />

        {/* Grid Sutil no fundo branco */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }} />

        {/* Título Principal */}
        <h1
          style={{
            fontSize: 'clamp(38px, 6.5vw, 78px)',
            fontWeight: 900,
            color: '#0F172A',
            textAlign: 'center',
            lineHeight: 1.07,
            letterSpacing: '-2.5px',
            maxWidth: 820,
            margin: '0 auto 22px',
            padding: '0 24px',
            position: 'relative',
          }}
        >
          Soluções inteligentes
          <br />
          <span style={{
            background: 'linear-gradient(90deg, #6366F1 10%, #A855F7 50%, #EC4899 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            para problemas reais.
          </span>
        </h1>

        {/* Subtítulo */}
        <p style={{
          fontSize: 'clamp(15px, 2vw, 18px)',
          color: '#64748B',
          textAlign: 'center',
          maxWidth: 500,
          margin: '0 auto 44px',
          padding: '0 24px',
          lineHeight: 1.7,
          fontWeight: 500,
          position: 'relative',
        }}>
          Desenvolvimento de softwares utilitários e experiências mobile imersivas.
        </p>

        {/* Botões */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', position: 'relative' }}>
          <Link
            to="/projetos"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
              color: '#fff', fontWeight: 700, fontSize: 15,
              padding: '14px 30px', borderRadius: 100, textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(99,102,241,0.3)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 14px 40px rgba(99,102,241,0.4)' }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.transform = 'translateY(0)'; el.style.boxShadow = '0 8px 32px rgba(99,102,241,0.3)' }}
          >
            Ver nossos apps
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            to="/contato"
            style={{
              display: 'inline-flex', alignItems: 'center',
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              color: '#0F172A', fontWeight: 700, fontSize: 14,
              padding: '14px 24px', borderRadius: 100, textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = '#6366F1'; el.style.color = '#6366F1' }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = '#E2E8F0'; el.style.color = '#0F172A' }}
          >
            Entrar em contato
          </Link>
        </div>

        <style>{`
          @keyframes orb1 { 0% { transform: translate(0,0); } 100% { transform: translate(60px, 40px); } }
          @keyframes orb2 { 0% { transform: translate(0,0); } 100% { transform: translate(-50px, 30px); } }
          @keyframes orb3 { 0% { transform: translate(0,0); } 100% { transform: translate(30px, -40px); } }
          @keyframes floatPhone { 0%, 100% { transform: translateY(0) rotate(-1.5deg); } 50% { transform: translateY(-14px) rotate(-1.5deg); } }
        `}</style>
      </div>

      {/* Floating Mockup */}
      <div style={{
        position: 'relative', zIndex: 20,
        marginTop: -170,
        display: 'flex', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <div style={{
          animation: 'floatPhone 5.5s ease-in-out infinite',
          filter: 'drop-shadow(0 30px 60px rgba(99,102,241,0.2)) drop-shadow(0 8px 24px rgba(0,0,0,0.1))',
        }}>
          <PhoneMockup />
        </div>
      </div>
      <div style={{ height: 60 }} />
    </section>
  )
}