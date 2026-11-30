// Generative covers — shown until real images/videos are added.
// Pure SVG, no network, crisp at any size.

const INK = '#131211'
const PAPER = '#ECE9E2'
const ACC = '#FF4A1C'

const Frame = ({ bg = PAPER, children }) => (
  <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="cover-art" aria-hidden="true">
    <rect width="800" height="600" fill={bg} />
    {children}
  </svg>
)

function Orbit() {
  return (
    <Frame bg={INK}>
      <defs>
        <pattern id="ht1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="4.5" cy="4.5" r="2.4" fill={PAPER} />
        </pattern>
        <radialGradient id="sh1" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="m1">
          <circle cx="400" cy="300" r="170" fill="url(#sh1)" />
        </mask>
      </defs>
      <circle cx="400" cy="300" r="170" fill="url(#ht1)" mask="url(#m1)" />
      <ellipse cx="400" cy="300" rx="290" ry="70" fill="none" stroke={PAPER} strokeWidth="1.5" transform="rotate(-18 400 300)" />
      <ellipse cx="400" cy="300" rx="330" ry="110" fill="none" stroke={PAPER} strokeWidth="1.5" strokeDasharray="2 8" transform="rotate(12 400 300)" />
      <circle cx="660" cy="215" r="14" fill={ACC} />
    </Frame>
  )
}

const TINT = '#E0DBD0'
function Wire() {
  const lines = []
  for (let i = 0; i <= 10; i++) {
    lines.push(<path key={'a' + i} d={`M${160 + i * 24} ${420 - i * 14} l240 140`} />)
    lines.push(<path key={'b' + i} d={`M${160 + i * 24} ${420 - i * 14} l0 -150`} />)
  }
  return (
    <Frame bg={TINT}>
      <g fill="none" stroke={INK} strokeWidth="1.2" opacity=".85">
        <path d="M160 420 400 560 640 420 400 280z" />
        <path d="M160 270 400 410 640 270 400 130z" />
        <path d="M160 270v150M640 270v150M400 410v150M400 130v150" />
        {lines}
      </g>
      <path d="M400 410 640 270v150L400 560z" fill={ACC} />
      <circle cx="400" cy="130" r="6" fill={INK} />
      <circle cx="160" cy="270" r="6" fill={INK} />
    </Frame>
  )
}

function UI() {
  return (
    <Frame bg="#DAD5CA">
      <g transform="rotate(-8 400 300)">
        <rect x="250" y="40" width="300" height="560" rx="44" fill={INK} />
        <rect x="264" y="54" width="272" height="532" rx="32" fill={PAPER} />
        <rect x="290" y="96" width="120" height="14" rx="7" fill={INK} />
        <rect x="290" y="122" width="190" height="10" rx="5" fill={INK} opacity=".25" />
        <rect x="290" y="156" width="220" height="150" rx="20" fill={ACC} />
        <circle cx="460" cy="206" r="30" fill={PAPER} opacity=".9" />
        <rect x="290" y="326" width="104" height="104" rx="18" fill={INK} />
        <rect x="406" y="326" width="104" height="104" rx="18" fill="none" stroke={INK} strokeWidth="2" />
        <rect x="290" y="450" width="220" height="12" rx="6" fill={INK} opacity=".2" />
        <rect x="290" y="472" width="160" height="12" rx="6" fill={INK} opacity=".2" />
        <rect x="290" y="520" width="220" height="44" rx="22" fill={INK} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="1.4">
        <path d="M70 120h90M70 140h60" />
        <rect x="610" y="420" width="120" height="80" rx="12" strokeDasharray="4 6" />
      </g>
    </Frame>
  )
}

function Grid() {
  const bars = [140, 220, 180, 300, 260, 340, 280, 390]
  return (
    <Frame bg={TINT}>
      <g stroke={INK} strokeOpacity=".15">
        {Array.from({ length: 13 }).map((_, i) => (
          <path key={i} d={`M${60 + i * 56.6} 40v520`} />
        ))}
      </g>
      <rect x="60" y="60" width="200" height="120" rx="14" fill={INK} />
      <rect x="276" y="60" width="200" height="120" rx="14" fill="none" stroke={INK} strokeWidth="1.6" />
      <rect x="492" y="60" width="248" height="120" rx="14" fill={ACC} />
      <rect x="60" y="196" width="680" height="344" rx="14" fill="none" stroke={INK} strokeWidth="1.6" />
      {bars.map((h, i) => (
        <rect key={i} x={100 + i * 80} y={520 - h} width="40" height={h} rx="6" fill={i === 5 ? ACC : INK} />
      ))}
    </Frame>
  )
}

function Type() {
  return (
    <Frame bg={ACC}>
      <text x="40" y="300" fontFamily="Bricolage Grotesque Variable, sans-serif" fontWeight="800" fontSize="260" letterSpacing="-14" fill={INK}>
        Motion
      </text>
      <text x="40" y="540" fontFamily="Bricolage Grotesque Variable, sans-serif" fontWeight="800" fontSize="260" letterSpacing="-14" fill="none" stroke={INK} strokeWidth="2">
        Motion
      </text>
      <path d="M40 360h720" stroke={INK} strokeWidth="2" strokeDasharray="2 10" />
      <circle cx="700" cy="110" r="40" fill={PAPER} />
    </Frame>
  )
}

function Halftone() {
  const dots = []
  for (let y = 0; y < 18; y++) {
    for (let x = 0; x < 24; x++) {
      const cx = 20 + x * 33
      const cy = 20 + y * 33
      const d = Math.hypot(cx - 520, cy - 260) / 420
      const r = Math.max(0, 13 * (1 - d))
      if (r > 0.6) dots.push(<circle key={x + '-' + y} cx={cx} cy={cy} r={r} />)
    }
  }
  return (
    <Frame bg={TINT}>
      <g fill={INK}>{dots}</g>
      <rect x="60" y="400" width="330" height="140" fill={ACC} />
      <text x="80" y="512" fontFamily="JetBrains Mono, monospace" fontSize="21" fill={INK}>
        GRID / TYPE / COLOUR
      </text>
    </Frame>
  )
}

export const covers = { orbit: Orbit, wire: Wire, ui: UI, grid: Grid, type: Type, halftone: Halftone }

// Small animated vector motifs, one per section (same language as the covers).
export function Motif({ kind = 'orbit' }) {
  let art
  if (kind === 'wire') {
    art = (
      <>
        <path className="acc m-pulse" d="M50 50 82 32v36L50 86z" />
        <g className="m-draw">
          <path pathLength="1" d="M18 32 50 14 82 32 50 50z" />
          <path pathLength="1" d="M18 32v36l32 18 32-18V32M50 50v36" />
        </g>
        <path className="m-dash" d="M18 68 50 50 82 68M50 14v36" />
      </>
    )
  } else if (kind === 'bars') {
    art = (
      <>
        <path d="M6 92h88" />
        {[46, 70, 34, 82, 58, 40].map((h, i) => (
          <rect key={i} className={'m-bar' + (i === 3 ? ' acc' : '')} x={10 + i * 14} y={90 - h} width="8" height={h} rx="2" style={{ animationDelay: `${i * -0.35}s` }} />
        ))}
      </>
    )
  } else if (kind === 'dots') {
    art = Array.from({ length: 36 }).map((_, k) => {
      const x = k % 6, y = (k / 6) | 0
      return <circle key={k} className={'m-dot' + (k === 14 ? ' acc' : '')} cx={10 + x * 16} cy={10 + y * 16} r="4.2" style={{ animationDelay: `${(x + y) * 0.14}s` }} />
    })
  } else if (kind === 'rings') {
    art = (
      <>
        {[0, 1, 2].map((i) => (
          <circle key={i} className="m-ring" cx="50" cy="50" r="46" style={{ animationDelay: `${i * 1.2}s` }} />
        ))}
        <circle className="acc" cx="50" cy="50" r="7" />
      </>
    )
  } else {
    art = (
      <>
        <circle cx="50" cy="50" r="26" />
        <ellipse cx="50" cy="50" rx="26" ry="9" />
        <ellipse cx="50" cy="50" rx="9" ry="26" />
        <g className="m-spin">
          <ellipse cx="50" cy="50" rx="47" ry="15" transform="rotate(-20 50 50)" />
          <circle className="acc" cx="94" cy="34" r="5" />
        </g>
        <ellipse className="m-dash" cx="50" cy="50" rx="44" ry="26" transform="rotate(16 50 50)" />
      </>
    )
  }
  return (
    <svg className={`motif motif-${kind}`} viewBox="0 0 100 100" aria-hidden="true">
      {art}
    </svg>
  )
}
