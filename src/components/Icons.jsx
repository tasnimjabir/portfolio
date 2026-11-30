// Custom icon set — drawn for this site. 1.5px strokes, square-ish terminals,
// one accent element per glyph (class "acc"). `pathLength=1` lets CSS
// redraw the strokes on hover.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

export const ArrowUpRight = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </svg>
)

export const ArrowDown = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 4v16" />
    <path d="m6 14 6 6 6-6" />
  </svg>
)

export const Play = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />
  </svg>
)

export const Close = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

// Sharp, slightly condensed star
export const Star = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...p}>
    <path
      d="M12 2.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 17.2 6.1 21l1.7-6.9L2.4 9.6l7-.5z"
      fill="currentColor"
    />
  </svg>
)

// Seller-level diamond
export const Diamond = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...p}>
    <path d="M12 3l9 9-9 9-9-9z" fill="currentColor" />
  </svg>
)

// Graduation cap
export const GradCap = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M2 9.5 12 5l10 4.5L12 14z" />
    <path d="M6 11.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7" />
    <path className="acc" d="M22 9.5V15" />
  </svg>
)

// Spark / asterisk used as a separator
export const Spark = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...p}>
    <path
      d="M12 1c.6 6.3 4.7 10.4 11 11-6.3.6-10.4 4.7-11 11-.6-6.3-4.7-10.4-11-11C7.3 11.4 11.4 7.3 12 1z"
      fill="currentColor"
    />
  </svg>
)

export const Quote = (p) => (
  <svg viewBox="0 0 48 36" width="1em" height="1em" aria-hidden="true" {...p}>
    <path
      d="M0 36V20C0 8 6 1 18 0v7c-6 1-9 5-9 11h9v18zm26 0V20C26 8 32 1 44 0v7c-6 1-9 5-9 11h9v18z"
      fill="currentColor"
    />
  </svg>
)

export const Monogram = (p) => (
  <svg viewBox="0 0 40 40" width="1em" height="1em" {...base} strokeWidth={3} {...p}>
    <path d="M7 11h24" />
    <path d="M19 11v14c0 6-4 8.5-9 7.5" />
    <circle cx="31" cy="27.5" r="3.2" className="acc" fill="currentColor" stroke="none" />
  </svg>
)

/* ───────── Tool glyphs (40×40) ───────── */

const G = ({ children, ...p }) => (
  <svg viewBox="0 0 40 40" width="40" height="40" {...base} {...p} className="glyph">
    {children}
  </svg>
)

export const toolGlyphs = {
  Photoshop: () => (
    <G>
      <rect x="5" y="5" width="18" height="18" pathLength="1" />
      <rect x="11" y="11" width="18" height="18" pathLength="1" />
      <rect x="17" y="17" width="18" height="18" className="acc" pathLength="1" />
      <path d="M21 31h2M25 31h2M29 31h2M21 27h2M25 27h2" pathLength="1" />
    </G>
  ),
  Illustrator: () => (
    <G>
      <path d="M5 31C11 9 29 31 35 9" pathLength="1" />
      <path d="M5 31 14 15M35 9 26 25" strokeDasharray="1.5 2.5" />
      <rect x="2.5" y="28.5" width="5" height="5" className="acc" pathLength="1" />
      <rect x="32.5" y="6.5" width="5" height="5" pathLength="1" />
      <circle cx="14" cy="15" r="1.6" />
      <circle cx="26" cy="25" r="1.6" />
    </G>
  ),
  'Premiere Pro': () => (
    <G>
      <rect x="4" y="9" width="17" height="5" rx="1" pathLength="1" />
      <rect x="12" y="17.5" width="22" height="5" rx="1" className="acc" pathLength="1" />
      <rect x="6" y="26" width="13" height="5" rx="1" pathLength="1" />
      <path d="M24 5v30" pathLength="1" />
      <path d="M21.5 5h5" />
    </G>
  ),
  'After Effects': () => (
    <G>
      <path d="M4 32C14 32 14 8 24 8s10 0 12 0" pathLength="1" />
      <path d="M4 32h32" strokeDasharray="1.5 3" />
      <path d="M8 28.5l3.5 3.5L8 35.5 4.5 32z" pathLength="1" />
      <path d="M24 4.5l3.5 3.5L24 11.5 20.5 8z" className="acc" pathLength="1" />
    </G>
  ),
  Blender: () => (
    <G>
      <path d="M20 4 34 12v16L20 36 6 28V12z" pathLength="1" />
      <path d="M6 12l14 8 14-8M20 20v16" pathLength="1" />
      <circle cx="20" cy="20" r="2.4" className="acc" fill="currentColor" />
      <circle cx="6" cy="12" r="1.6" fill="currentColor" />
      <circle cx="34" cy="12" r="1.6" fill="currentColor" />
      <circle cx="20" cy="36" r="1.6" fill="currentColor" />
    </G>
  ),
  Figma: () => (
    <G>
      <path d="M4 10h4M10 4v4M36 10h-4M30 4v4M4 30h4M10 36v-4M36 30h-4M30 36v-4" />
      <rect x="10" y="10" width="20" height="20" pathLength="1" />
      <path d="M20 13.5l3 3-3 3-3-3zM20 20.5l3 3-3 3-3-3z" className="acc" pathLength="1" />
    </G>
  ),
  Spline: () => (
    <G>
      <path d="M4 28c6-16 12 4 18-8s8-12 14-10" pathLength="1" />
      <ellipse cx="22" cy="20" rx="8" ry="3" strokeDasharray="1.5 2.5" />
      <circle cx="22" cy="20" r="4" className="acc" fill="currentColor" />
      <circle cx="4" cy="28" r="1.8" />
      <circle cx="36" cy="10" r="1.8" />
    </G>
  ),
  AutoCAD: () => (
    <G>
      <path d="M20 4v12M20 24v12M4 20h12M24 20h12" pathLength="1" />
      <rect x="16" y="16" width="8" height="8" className="acc" pathLength="1" />
      <path d="M6 34h28M6 31v6M34 31v6" />
    </G>
  ),
  HTML: () => (
    <G>
      <path d="M12 10 3 20l9 10M28 10l9 10-9 10" pathLength="1" />
      <path d="M23 7 17 33" className="acc" pathLength="1" />
    </G>
  ),
  CSS: () => (
    <G>
      <path d="M12 5c-4 0-4 3-4 6s0 6-4 9c4 3 4 6 4 9s0 6 4 6M28 5c4 0 4 3 4 6s0 6 4 9c-4 3-4 6-4 9s0 6-4 6" pathLength="1" />
      <rect x="15" y="15" width="10" height="10" rx="2" className="acc" fill="currentColor" />
    </G>
  ),
  JavaScript: () => (
    <G>
      <rect x="4" y="6" width="32" height="28" rx="3" pathLength="1" />
      <path d="M4 12h32" />
      <path d="m10 18 6 5-6 5" pathLength="1" />
      <rect x="19" y="26" width="9" height="2.6" className="acc" fill="currentColor" stroke="none" />
    </G>
  ),
  React: () => (
    <G>
      <circle cx="20" cy="7" r="3.5" className="acc" fill="currentColor" />
      <path d="M20 10.5v6M20 16.5 8 23.5M20 16.5l12 7M20 16.5v7" pathLength="1" />
      <rect x="4.5" y="24" width="7" height="7" rx="1.5" pathLength="1" />
      <rect x="16.5" y="24" width="7" height="7" rx="1.5" pathLength="1" />
      <rect x="28.5" y="24" width="7" height="7" rx="1.5" pathLength="1" />
    </G>
  ),
  'Three.js': () => (
    <G>
      <path d="M20 4 36 32H4z" pathLength="1" />
      <path d="M20 4l-4 20M4 32l12-8 20 8" pathLength="1" />
      <circle cx="16" cy="24" r="2.4" className="acc" fill="currentColor" />
    </G>
  ),
  Bootstrap: () => (
    <G>
      <rect x="4" y="6" width="32" height="28" rx="2" pathLength="1" />
      <path d="M12 6v28M20 6v28M28 6v28" strokeDasharray="1.5 2.5" />
      <rect x="4" y="14" width="24" height="8" className="acc" fill="currentColor" stroke="none" />
    </G>
  ),
}

/* Real brand logos, served from /public/icons */
const Logo = ({ src, className = 'tool-logo' }) => (
  <img className={className} src={import.meta.env.BASE_URL + src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
)

const toolSrc = {
  Photoshop: 'icons/photoshop.svg',
  Illustrator: 'icons/illustrator.svg',
  'Premiere Pro': 'icons/premiere-pro.svg',
  'After Effects': 'icons/after-effects.svg',
  Blender: 'icons/blender.svg',
  Figma: 'icons/figma.svg',
  Spline: 'icons/spline.webp',
  AutoCAD: 'icons/autocad.svg',
  HTML: 'icons/html.svg',
  CSS: 'icons/css.svg',
  JavaScript: 'icons/javascript.svg',
  React: 'icons/react.svg',
  'Three.js': 'icons/threejs.svg',
  Bootstrap: 'icons/bootstrap.svg',
}

export const tools = Object.fromEntries(
  Object.entries(toolSrc).map(([name, src]) => [name, () => <Logo src={src} />])
)

export const FiverrLogo = () => <Logo src="icons/fiverr.svg" className="fiverr-logo" />
export const FiverrMark = () => <Logo src="icons/fiverr-f.svg" className="fiverr-logo fiverr-mark" />
export const DriveLogo = () => <Logo src="icons/google-drive.svg" className="drive-logo" />

/* Process glyphs */
export const steps = {
  listen: () => (
    <G>
      <circle cx="20" cy="20" r="14" pathLength="1" />
      <circle cx="20" cy="20" r="8" strokeDasharray="1.5 2.5" />
      <circle cx="20" cy="20" r="3" className="acc" fill="currentColor" />
    </G>
  ),
  structure: () => (
    <G>
      <rect x="4" y="5" width="12" height="9" pathLength="1" />
      <rect x="24" y="5" width="12" height="9" pathLength="1" />
      <rect x="14" y="26" width="12" height="9" className="acc" pathLength="1" />
      <path d="M10 14v6h20v-6M20 20v6" pathLength="1" />
    </G>
  ),
  craft: () => (
    <G>
      <rect x="5" y="5" width="30" height="30" rx="4" pathLength="1" />
      <path d="M5 14h30M14 14v21" pathLength="1" />
      <circle cx="25" cy="25" r="5" className="acc" fill="currentColor" />
    </G>
  ),
  motion: () => (
    <G>
      <circle cx="28" cy="20" r="7" className="acc" fill="currentColor" />
      <path d="M4 14h12M2 20h14M6 26h10" pathLength="1" />
    </G>
  ),
  ship: () => (
    <G>
      <path d="M8 20l8 8L33 9" pathLength="1" />
      <path d="M4 34h32" className="acc" pathLength="1" />
    </G>
  ),
}
