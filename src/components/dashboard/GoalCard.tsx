import { useUIStore } from '@/store/uiStore'

function DonutChart({ progress, size = 52 }: { progress: number; size?: number }) {
  const strokeWidth = 5
  const r = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * r
  const fill = Math.max(0, Math.min(1, progress / 100)) * circumference
  const cx = size / 2
  const cy = size / 2

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="var(--warning-soft)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="var(--warning)"
        strokeWidth={strokeWidth}
        strokeDasharray={`${fill} ${circumference}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <text
        x={cx} y={cy + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={11}
        fontWeight={700}
        fill="var(--warning)"
      >
        {progress}%
      </text>
    </svg>
  )
}

export function GoalCard() {
  const { showToast } = useUIStore()

  // Placeholder — sera piloté par un store objectif
  const goal = {
    name: '5 candidatures par semaine',
    targetDate: '30 mai 2026',
    progress: 60,
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
        <h3
          style={{
            margin: 0,
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--ink-3)',
          }}
        >
          Objectif
        </h3>
        <button
          className="btn btn-sm btn-ghost"
          style={{ fontSize: 11, color: 'var(--ink-3)' }}
          onClick={() => showToast('Modification des objectifs bientôt disponible')}
        >
          Modifier
        </button>
      </div>
      <div className="flex items-center gap-3">
        <DonutChart progress={goal.progress} size={52} />
        <div className="flex-1 min-w-0">
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>
            {goal.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>
            Cible : {goal.targetDate}
          </div>
        </div>
      </div>
    </div>
  )
}
