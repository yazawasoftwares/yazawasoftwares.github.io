import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const values = [
  { icon: '🎯', title: 'Foco no Usuário', desc: 'Cada decisão de design começa com uma pergunta: isso resolve um problema real para alguém?' },
  { icon: '⚡', title: 'Velocidade com Qualidade', desc: 'Enviamos rápido, mas nunca sacrificamos a experiência. Código limpo, produtos polidos.' },
  { icon: '🌱', title: 'Crescimento Contínuo', desc: 'Aprendemos com cada produto, cada feedback e cada falha. Iteramos sem parar.' },
  { icon: '🤝', title: 'Transparência', desc: 'Somos diretos com nossos usuários. Sem enganação, sem letrinhas miúdas.' },
]

// COMENTADO PARA NÃO DAR ERRO NO DEPLOY (Pode descomentar quando for usar)
/*
const team = [
  {
    name: 'Equipe Yazawa',
    role: 'Desenvolvimento & Design',
    // photo: '/images/team-photo.jpg',  // ← adicione o caminho da sua foto aqui
    initials: 'YS',
    gradient: 'linear-gradient(135deg, #6366F1, #A855F7)',
  },
]
*/

export default function About() {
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
          position: 'absolute', top: '-10%', left: '20%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }} />
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)', borderRadius: 100,
            padding: '5px 16px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: 'rgba(255,255,255,0.7)' }}>SOBRE NÓS</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(34px, 5vw, 60px)', fontWeight: 900,
            color: '#fff', letterSpacing: -2, lineHeight: 1.1, margin: '0 0 20px',
          }}>
            Um estúdio obcecado por{' '}
            <span style={{
              background: 'linear-gradient(90deg, #a5b4fc, #c084fc, #f472b6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>experiência.</span>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>
            A Yazawa Softwares é um estúdio independente focado em construir aplicativos mobile e ferramentas digitais que as pessoas realmente querem usar.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section style={{ maxWidth: 880, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{
          background: '#FFFFFF', borderRadius: 28,
          padding: 'clamp(32px, 5vw, 56px)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 16px 48px rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.09)',
          marginBottom: 60,
        }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: '#6366F1', marginBottom: 12 }}>NOSSA MISSÃO</p>
          <p style={{
            fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, color: '#0F172A',
            lineHeight: 1.45, margin: 0, letterSpacing: -0.5,
          }}>
            "Transformar problemas do dia a dia em soluções elegantes que cabem no bolso de qualquer pessoa."
          </p>
        </div>

        {/* Studio photo placeholder */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: 24, overflow: 'hidden',
          boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 16px 48px rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.09)',
          marginBottom: 60, height: 320,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          {/* Replace this div with: <img src="/images/studio.jpg" alt="Estúdio Yazawa" style={{width:'100%',height:'100%',objectFit:'cover'}} /> */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(168,85,247,0.08) 100%)',
          }} />
          <div style={{ textAlign: 'center', position: 'relative' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🏢</div>
            <p style={{ fontSize: 13, color: '#94A3B8', margin: 0, fontWeight: 500 }}>
              Foto do estúdio — substitua por{' '}
              <code style={{ fontSize: 12, background: '#F1F5F9', padding: '2px 6px', borderRadius: 4, color: '#6366F1' }}>
                /images/studio.jpg
              </code>
            </p>
          </div>
        </div>

        {/* Values */}
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', letterSpacing: -0.8, marginBottom: 24 }}>
          O que nos guia
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {values.map((v) => (
            <div key={v.title} style={{
              background: '#FFFFFF', borderRadius: 20, padding: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 8px 24px rgba(99,102,241,0.07)',
              border: '1px solid rgba(99,102,241,0.09)',
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{v.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', margin: '0 0 8px', letterSpacing: -0.2 }}>{v.title}</h3>
              <p style={{ fontSize: 14, color: '#64748B', margin: 0, lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}