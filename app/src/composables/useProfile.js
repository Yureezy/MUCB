import { reactive, ref, computed, watch } from 'vue'
import { session, profileKey } from './useAuth'

// Port of the profile state + all derived calculations from verticale (1).html
// (F/store/restore/refresh, lines ~1586-1692). Every displayed number in this
// file is a `computed`, so anything that reads it (Mon Profil now, Corps/Plan
// later) updates automatically — no manual refresh() call needed like the original.

const DEFAULTS = { pname: '', ph: '', bw: '', sq: '', reach: '', vert: '', lvl: 'int', per: 'off' }
const RIM = 305
const DUNK = 320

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
function num(v) {
  const n = parseFloat(v)
  return isFinite(n) ? n : 0
}
function fr(n, d) {
  return n.toFixed(d).replace('.', ',')
}

export const profile = reactive({ ...DEFAULTS })
export const saved = ref(false)
let savedTimer = null

function restore() {
  Object.assign(profile, DEFAULTS)
  const raw = readJSON(profileKey(), null)
  if (raw) {
    Object.keys(DEFAULTS).forEach((k) => {
      if (raw[k] !== undefined && raw[k] !== null) profile[k] = raw[k]
    })
  }
}
restore()
// Original calls loadProfile() -> restore() from login()/logout(); here that's just
// "whenever the active session changes, reload that session's profile".
watch(session, restore)

export function store() {
  const ok = writeJSON(profileKey(), { ...profile })
  if (ok) {
    saved.value = true
    clearTimeout(savedTimer)
    savedTimer = setTimeout(() => {
      saved.value = false
    }, 1400)
  }
  return ok
}
// Persist on every change, same as the original's input+change listeners on each field.
watch(profile, store, { deep: true })

export function wipeProfile() {
  try {
    localStorage.removeItem(profileKey())
  } catch (e) {
    /* rien à effacer si le stockage est indisponible */
  }
  Object.assign(profile, DEFAULTS)
}

const w = computed(() => num(profile.bw))
const s = computed(() => num(profile.sq))
const h = computed(() => num(profile.ph))
const v = computed(() => num(profile.vert))
const reachGiven = computed(() => num(profile.reach))
const reach = computed(() => (reachGiven.value > 0 ? reachGiven.value : h.value > 0 ? h.value * 1.33 : 0))
const att = computed(() => (reach.value > 0 && v.value > 0 ? reach.value + v.value : 0))

export const whoami = computed(() => {
  if (h.value > 0 || w.value > 0) {
    const line = (h.value > 0 ? Math.round(h.value) + ' cm' : '') + (h.value > 0 && w.value > 0 ? ' · ' : '') + (w.value > 0 ? Math.round(w.value) + ' kg' : '')
    const lbl = { deb: 'Débutant', int: 'Confirmé', adv: 'Compétiteur' }[profile.lvl] + ' · ' + (profile.per === 'in' ? 'En saison' : 'Intersaison')
    return { name: profile.pname ? profile.pname : 'Profil', rest: line + ' · ' + lbl }
  }
  return { name: 'Profil', rest: 'non renseigné' }
})

export const ratio = computed(() => (w.value > 0 && s.value > 0 ? s.value / w.value : null))
export const ratioText = computed(() => (ratio.value !== null ? fr(ratio.value, 2) : '—'))
export const fillPct = computed(() => (ratio.value !== null ? Math.max(0, Math.min(100, ((ratio.value - 0.5) / 1.5) * 100)) : 0))
export const targetText = computed(() => {
  if (ratio.value === null) return ''
  return ratio.value >= 1.5 ? '— base de force acquise' : `— il te manque ${Math.round(w.value * 1.5 - s.value)} kg`
})
export const phaseHtml = computed(() => {
  if (ratio.value === null) return 'Renseigne ton poids et ton squat maximal pour situer ta force relative.'
  if (ratio.value >= 1.5) {
    return `<strong>Phase conversion.</strong> La base est là. Le levier passe du côté réactif, complex training et technique d'appel. L'onglet Force-vitesse te dira où exactement.`
  }
  if (ratio.value >= 1.2) {
    return `<strong>Phase mixte.</strong> Charge le squat deux fois par semaine tout en menant le travail réactif en parallèle. Le plan 12 semaines est calibré pour ce profil.`
  }
  return `<strong>Phase force.</strong> Tes plus gros gains de détente sont ici, avant tout le reste. Priorité au squat lourd et à l'unilatéral.`
})

export const objSq15 = computed(() => (w.value > 0 ? Math.round(w.value * 1.5) + ' kg' : '—'))
export const objSq20 = computed(() => (w.value > 0 ? Math.round(w.value * 2) + ' kg' : '—'))
export const objProt = computed(() => (w.value > 0 ? Math.round(w.value * 1.6) + '–' + Math.round(w.value * 2.2) + ' g' : '—'))
export const objGain = computed(() => (w.value > 0 ? Math.round(w.value * 2.5) + '–' + Math.round(w.value * 5) + ' g / sem' : '—'))
export const objCont = computed(() => {
  const bands = { deb: [25, 40], int: [40, 65], adv: [55, 80] }
  let b = bands[profile.lvl] || bands.int
  if (profile.per === 'in') b = [Math.round(b[0] / 2), Math.round(b[1] / 2)]
  return b[0] + '–' + b[1]
})

export const objReach = computed(() => (reach.value > 0 ? Math.round(reach.value) + ' cm' : '—'))
export const reachSrc = computed(() => (reachGiven.value > 0 ? 'mesurée' : h.value > 0 ? 'estimée à partir de ta taille — mesure-la pour affiner' : '—'))
export const objAtt = computed(() => (att.value > 0 ? Math.round(att.value) + ' cm' : '—'))
export const objRim = computed(() => {
  if (reach.value <= 0) return '—'
  if (att.value > 0) return att.value >= RIM ? 'atteint' : '+' + Math.round(RIM - att.value) + ' cm'
  return Math.round(RIM - reach.value) + ' cm de détente'
})
export const objDunk = computed(() => {
  if (reach.value <= 0) return '—'
  if (att.value > 0) return att.value >= DUNK ? 'atteint' : '+' + Math.round(DUNK - att.value) + ' cm'
  return Math.round(DUNK - reach.value) + ' cm de détente'
})
export const dunkTxtHtml = computed(() => {
  if (reach.value > 0 && v.value > 0) {
    const need = DUNK - att.value
    if (need <= 0) return `Tu es au-dessus du seuil du dunk à une main. À partir d'ici, ce qui bloque n'est plus la détente mais la technique d'appel et la prise de ballon.`
    if (need <= 10) {
      return `Il te manque <b>${Math.round(need)} cm</b>. C'est à portée d'un cycle de douze semaines bien conduit. Travaille aussi l'appel : quelques centimètres se gagnent en technique pure, sans rien changer physiquement.`
    }
    if (need <= 25) return `Il te manque <b>${Math.round(need)} cm</b>. Compte deux à trois cycles. C'est un objectif réaliste sur un an de travail sérieux, pas sur un été.`
    return `Il te manque <b>${Math.round(need)} cm</b>. C'est un chantier de plusieurs années, et il passe d'abord par la force de base. Vise le cercle du bout des doigts comme premier jalon, c'est un objectif mesurable et atteignable.`
  }
  if (reach.value > 0) return `Renseigne ta détente avec élan pour voir l'écart qui te sépare du cercle.`
  return `Renseigne ta taille et ta détente pour voir l'écart.`
})

// Consumed by the not-yet-ported Corps panel — defined now so it "just works" later.
export const corpsHeadText = computed(() => (h.value > 0 ? Math.round(h.value) + ' cm' : 'Taille inconnue') + (w.value > 0 ? ' pour ' + Math.round(w.value) + ' kg' : ''))
export const corpsGainText = computed(() => (w.value > 0 ? Math.round(w.value * 2.5) + ' à ' + Math.round(w.value * 5) + ' g par semaine pour toi' : 'selon ton poids'))
export const corpsProtText = computed(() => (w.value > 0 ? Math.round(w.value * 1.6) + ' à ' + Math.round(w.value * 2.2) + ' g par jour' : 'selon ton poids'))
