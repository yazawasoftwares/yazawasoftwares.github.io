import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const sections = [
  {
    title: '1. Informações que coletamos',
    content: `Coletamos apenas as informações necessárias para fornecer nossos serviços. Isso pode incluir dados que você nos fornece diretamente (como nome e e-mail ao entrar em contato), dados de uso anônimos gerados automaticamente ao usar nossos aplicativos, e informações do dispositivo necessárias para o funcionamento correto dos apps.`,
  },
  {
    title: '2. Como usamos suas informações',
    content: `Utilizamos as informações coletadas exclusivamente para: melhorar a experiência nos nossos aplicativos, responder às suas solicitações de suporte, enviar comunicações relacionadas ao serviço (apenas com seu consentimento), e identificar e corrigir problemas técnicos.`,
  },
  {
    title: '3. Compartilhamento de dados',
    content: `A Yazawa Softwares não vende, aluga ou compartilha seus dados pessoais com terceiros para fins comerciais. Podemos compartilhar dados agregados e anônimos para fins de análise. Em casos exigidos por lei, podemos divulgar informações às autoridades competentes.`,
  },
  {
    title: '4. Armazenamento e segurança',
    content: `Seus dados são armazenados em servidores seguros com criptografia em trânsito e em repouso. Adotamos práticas de segurança reconhecidas pela indústria para proteger suas informações contra acesso não autorizado, alteração, divulgação ou destruição.`,
  },
  {
    title: '5. Seus direitos',
    content: `Conforme a Lei Geral de Proteção de Dados (LGPD), você tem direito a: acessar os dados que temos sobre você, solicitar a correção de dados incorretos, pedir a exclusão dos seus dados, revogar o consentimento a qualquer momento, e solicitar a portabilidade dos seus dados. Para exercer qualquer um desses direitos, entre em contato pelo e-mail contato@yazawa.dev.`,
  },
  {
    title: '6. Cookies e rastreamento',
    content: `Nossos aplicativos e site podem utilizar cookies estritamente necessários para o funcionamento. Não utilizamos cookies de rastreamento de terceiros para publicidade comportamental. Você pode desativar cookies nas configurações do seu navegador.`,
  },
  {
    title: '7. Alterações nesta política',
    content: `Podemos atualizar esta Política de Privacidade periodicamente. Quando o fizermos, revisaremos a data de "última atualização" no topo desta página. Recomendamos que você revise esta política regularmente para se manter informado.`,
  },
  {
    title: '8. Contato',
    content: `Se tiver dúvidas, preocupações ou solicitações relacionadas à sua privacidade, entre em contato conosco: contato@yazawa.dev. Respondemos a todas as solicitações em até 15 dias úteis.`,
  },
]

export default function Privacy() {
  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />

      {/* Header */}
      <section style={{
        paddingTop: 130, paddingBottom: 60,
        background: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
      }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.18)', borderRadius: 100,
            padding: '5px 14px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: '#6366F1' }}>LEGAL</span>
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, color: '#0F172A', letterSpacing: -1.5, margin: '0 0 12px' }}>
            Política de Privacidade
          </h1>
          <p style={{ fontSize: 15, color: '#64748B', margin: 0 }}>
            Última atualização: julho de 2025 &nbsp;·&nbsp; Yazawa Softwares
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '64px 24px 100px' }}>
        <div style={{
          background: '#FFFFFF', borderRadius: 24, padding: 'clamp(28px, 5vw, 48px)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.04), 0 12px 40px rgba(99,102,241,0.07)',
          border: '1px solid rgba(99,102,241,0.09)',
        }}>
          <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginTop: 0, marginBottom: 36 }}>
            A Yazawa Softwares ("nós", "nosso" ou "estúdio") se compromete a proteger a privacidade dos usuários dos nossos aplicativos e serviços. Esta política descreve como coletamos, usamos e protegemos suas informações pessoais.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {sections.map((s) => (
              <div key={s.title}>
                <h2 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', margin: '0 0 10px', letterSpacing: -0.3 }}>
                  {s.title}
                </h2>
                <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, margin: 0 }}>{s.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
