import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#0F172A', color: 'rgba(255,255,255,0.4)', padding: '40px 24px' }}>
      <div style={{
        maxWidth: 1140, margin: '0 auto',
        display: 'flex', flexWrap: 'wrap',
        justifyContent: 'space-between', alignItems: 'center', gap: 16,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 60%, #EC4899 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 14 }}>Y</span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 700, fontSize: 14 }}>Yazawa Softwares</span>
        </Link>

        <p style={{ fontSize: 13, textAlign: 'center', margin: 0 }}>
          © {new Date().getFullYear()} Yazawa Softwares. Todos os direitos reservados.
        </p>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <Link
            to="/privacidade"
            style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.85)')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.4)')}
          >
            Política de Privacidade
          </Link>
          <a
            href="mailto:contato@yazawa.dev"
            style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.85)')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.4)')}
          >
            contato@yazawa.dev
          </a>
        </div>
      </div>
    </footer>
  )
}
