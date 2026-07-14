const grades = [
  { subject: 'Matemática', grade: 9.5, color: '#6366F1' },
  { subject: 'Física', grade: 8.2, color: '#A855F7' },
  { subject: 'Química', grade: 7.8, color: '#EC4899' },
  { subject: 'História', grade: 9.1, color: '#06B6D4' },
  { subject: 'Inglês', grade: 8.6, color: '#10B981' },
]

export default function PhoneMockup() {
  return (
    <div style={{
      width: 256,
      height: 510,
      borderRadius: 44,
      background: '#0F172A',
      border: '2px solid rgba(255,255,255,0.1)',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 14, left: '50%',
        transform: 'translateX(-50%)',
        width: 96, height: 26, borderRadius: 18,
        background: '#000', zIndex: 10,
      }} />

      <div style={{ paddingTop: 52, paddingLeft: 18, paddingRight: 18 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.35)', marginBottom: 2, fontWeight: 600, letterSpacing: 0.8 }}>
              KITSUNE GRADES
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>2º Semestre</div>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: 'linear-gradient(135deg, #6366F1, #A855F7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 17 }}>🦊</span>
          </div>
        </div>

        {/* GPA card — glassmorphism */}
        <div style={{
          background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 55%, #EC4899 100%)',
          borderRadius: 18, padding: '14px 16px', marginBottom: 14,
        }}>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.65)', fontWeight: 700, letterSpacing: 0.8, marginBottom: 3 }}>
            MÉDIA GERAL
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: '#fff', letterSpacing: -2, lineHeight: 1 }}>
            8.64
          </div>
          <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.55)', marginTop: 5 }}>
            ↑ +0.3 desde o último bimestre
          </div>
        </div>

        {/* Grades list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {grades.map(({ subject, grade, color }) => (
            <div key={subject} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 11, padding: '9px 11px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{ width: 5, height: 26, borderRadius: 2.5, background: color }} />
                <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{subject}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{grade.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div style={{
        position: 'absolute', bottom: 10, left: '50%',
        transform: 'translateX(-50%)',
        width: 96, height: 4, borderRadius: 2,
        background: 'rgba(255,255,255,0.22)',
      }} />
    </div>
  )
}
