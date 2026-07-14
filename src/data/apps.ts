export interface App {
  id: string
  name: string
  tagline: string
  description: string
  // emoji icon shown when no image is provided
  icon: string
  // optional: URL to an actual image (e.g. app screenshot or icon PNG)
  iconImage?: string
  gradient: string
  category: string
  rating: number
  downloads: string
  playStoreUrl?: string
  websiteUrl?: string
}

export const apps: App[] = [
  {
    id: 'kitsune-grades',
    name: 'Kitsune Grades',
    tagline: 'Acompanhe suas notas com estilo',
    description: 'Gerenciamento de notas escolares com design moderno e cálculo automático de médias.',
    icon: '🦊',
    // iconImage: '/images/kitsune-icon.png',  // ← uncomment and add your image
    gradient: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
    category: 'Educação',
    rating: 4.8,
    downloads: '12k+',
    playStoreUrl: '#',
    websiteUrl: '#',
  },
  {
    id: 'yazawa-calc',
    name: 'Yazawa Calc',
    tagline: 'Calculadora reimaginada',
    description: 'Calculadora científica com interface fluída, histórico de operações e temas personalizáveis.',
    icon: '🧮',
    // iconImage: '/images/calc-icon.png',
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #6366F1 100%)',
    category: 'Utilidades',
    rating: 4.6,
    downloads: '8k+',
    playStoreUrl: '#',
    websiteUrl: '#',
  },
  {
    id: 'focus-flow',
    name: 'FocusFlow',
    tagline: 'Produtividade sem distrações',
    description: 'Timer Pomodoro com sessões inteligentes, estatísticas de foco e integração com tarefas.',
    icon: '🎯',
    // iconImage: '/images/focusflow-icon.png',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #A855F7 100%)',
    category: 'Produtividade',
    rating: 4.9,
    downloads: '20k+',
    playStoreUrl: '#',
    websiteUrl: '#',
  },
]
