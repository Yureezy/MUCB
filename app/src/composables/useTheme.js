import { ref } from 'vue'

// Port of the theme system from verticale (1).html — same math, same storage key,
// so a browser that already has a saved theme keeps it after the migration.
const TKEY = 'verticale.theme.v1'

const MUCB = { acc: '#006db3', bg: '#edf3f6', dk: '#bed6ea', surf: '#ffffff', a2: '#f6ce4c' }
export const DEFAULT_THEME = { acc: MUCB.acc, bg: MUCB.bg, dk: MUCB.dk, surf: MUCB.surf, a2: MUCB.a2 }

export const PRESETS = [
  { n: 'MUCB Omnisports', acc: MUCB.acc, bg: MUCB.bg, dk: MUCB.dk, surf: MUCB.surf, a2: MUCB.a2 },
  { n: 'MUCB sombre', acc: '#f6ce4c', bg: '#062a44', dk: '#0d3d5f', surf: '#0b3552', a2: '#4892c9' },
  { n: 'Parquet', acc: '#1B4B8F', bg: '#E0CFA8' },
  { n: 'Bleu nuit', acc: '#E8A33D', bg: '#14243D' },
  { n: 'Grenat', acc: '#8E1B2E', bg: '#F0E9E2' },
  { n: 'Vert', acc: '#0E5C42', bg: '#EDE9DC' },
  { n: 'Ardoise', acc: '#3E7CB1', bg: '#1E2228' },
  { n: 'Sable', acc: '#C2410C', bg: '#F6F1E7' },
]

function hex2rgb(x) {
  x = (x || '').replace('#', '')
  if (x.length === 3) x = x[0] + x[0] + x[1] + x[1] + x[2] + x[2]
  const n = parseInt(x, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
function rgb2hex(c) {
  return '#' + c.map((v) => ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2)).join('')
}
function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}
function lum(c) {
  const s = c.map((v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2]
}

function readJSON(k, d) {
  try {
    const r = localStorage.getItem(k)
    return r ? JSON.parse(r) : d
  } catch (e) {
    return d
  }
}
function writeJSON(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v))
    return true
  } catch (e) {
    return false
  }
}

function applyThemeVars(a, b, x) {
  x = x || {}
  const R = document.documentElement.style
  const c = hex2rgb(b)
  const W = [255, 255, 255]
  const K = [0, 0, 0]
  const dark = lum(c) < 0.35
  R.setProperty('--parquet', b)
  R.setProperty('--parquet-dk', x.dk || rgb2hex(mix(c, dark ? W : K, dark ? 0.1 : 0.13)))
  R.setProperty('--chalk', x.surf || rgb2hex(mix(c, W, dark ? 0.06 : 0.72)))
  R.setProperty('--line', a)
  const a2 = x.a2 || a
  const a2c = hex2rgb(a2)
  R.setProperty('--accent2', a2)
  R.setProperty('--accent2-soft', `rgba(${a2c[0]},${a2c[1]},${a2c[2]},.20)`)
  R.setProperty('--gold', lum(a2c) > 0.45 ? rgb2hex(mix(a2c, K, 0.55)) : a2)
  if (dark) {
    R.setProperty('--ink', '#F3F0E8')
    R.setProperty('--ink-soft', 'rgba(243,240,232,.60)')
    R.setProperty('--rule', 'rgba(243,240,232,.20)')
  } else {
    R.setProperty('--ink', '#171B21')
    R.setProperty('--ink-soft', '#5C6472')
    R.setProperty('--rule', 'rgba(23,27,33,.14)')
  }
  const m = document.querySelector('meta[name=theme-color]')
  if (m) m.setAttribute('content', b)
}

// Module-level (not per-component) so nav bar, Home card, and app init all share one state.
export const acc = ref(DEFAULT_THEME.acc)
export const bg = ref(DEFAULT_THEME.bg)

// Called once from App.vue on startup — applies before the user ever opens the Home card.
export function initTheme() {
  const t = readJSON(TKEY, DEFAULT_THEME)
  acc.value = t.acc || DEFAULT_THEME.acc
  bg.value = t.bg || DEFAULT_THEME.bg
  applyThemeVars(acc.value, bg.value, t)
}

export function setTheme(a, b, x) {
  acc.value = a
  bg.value = b
  const o = { acc: a, bg: b }
  if (x) {
    if (x.dk) o.dk = x.dk
    if (x.surf) o.surf = x.surf
    if (x.a2) o.a2 = x.a2
  }
  writeJSON(TKEY, o)
  applyThemeVars(a, b, x)
}

export function resetTheme() {
  setTheme(DEFAULT_THEME.acc, DEFAULT_THEME.bg, DEFAULT_THEME)
}
