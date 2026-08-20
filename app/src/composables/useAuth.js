import { ref } from 'vue'

// Port of the local-accounts system from verticale (1).html.
// The original file has this comment above the equivalent code, kept here verbatim
// because it's the actual design intent, not just a note:
//
//   Comptes locaux — Stockage navigateur uniquement. Ce n'est pas une frontiere de
//   securite : c'est un separateur de profils pour plusieurs joueurs sur un meme
//   appareil. La structure (utilisateur -> profil) est celle qu'on reprendra telle
//   quelle le jour ou l'on branche une vraie base de donnees.
//
// That's exactly the shape Spec 3 (Supabase) will replace — same keys, real backend.
const UKEY = 'verticale.users.v1'
const SKEY = 'verticale.session.v1'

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

function users() {
  return readJSON(UKEY, {})
}

async function hash(txt) {
  if (window.crypto && crypto.subtle && crypto.subtle.digest) {
    const b = new TextEncoder().encode('verticale::' + txt)
    const buf = await crypto.subtle.digest('SHA-256', b)
    return Array.prototype.map.call(new Uint8Array(buf), (x) => ('00' + x.toString(16)).slice(-2)).join('')
  }
  return 'plain::' + txt
}

// Module-level (not per-component) so every component sees the same session.
export const session = ref(null)
try {
  session.value = localStorage.getItem(SKEY) || null
} catch (e) {
  session.value = null
}
if (session.value && !users()[session.value]) session.value = null

export function profileKey() {
  return 'verticale.profil.' + (session.value || 'invite')
}

export function currentUser() {
  if (!session.value) return null
  return users()[session.value] || null
}

function setSession(id) {
  session.value = id
  try {
    if (id) localStorage.setItem(SKEY, id)
    else localStorage.removeItem(SKEY)
  } catch (e) {
    /* stockage bloqué : la session reste valide pour cet onglet seulement */
  }
}

export async function signup(id, pw, name) {
  id = (id || '').trim().toLowerCase()
  pw = pw || ''
  if (!id) return { error: 'Renseigne un identifiant.' }
  if (pw.length < 4) return { error: 'Le mot de passe fait au moins 4 caractères.' }
  const db = users()
  if (db[id]) return { error: 'Ce compte existe déjà. Connecte-toi.' }
  const hh = await hash(pw)
  db[id] = { name: (name || '').trim(), h: hh, at: Date.now() }
  if (!writeJSON(UKEY, db)) {
    return { error: "Impossible d'enregistrer : le stockage du navigateur est bloqué." }
  }
  setSession(id)
  return { ok: true }
}

export async function signin(id, pw) {
  id = (id || '').trim().toLowerCase()
  pw = pw || ''
  if (!id) return { error: 'Renseigne un identifiant.' }
  if (pw.length < 4) return { error: 'Le mot de passe fait au moins 4 caractères.' }
  const db = users()
  if (!db[id]) return { error: 'Compte inconnu sur cet appareil.' }
  const hh = await hash(pw)
  if (db[id].h !== hh) return { error: 'Mot de passe incorrect.' }
  setSession(id)
  return { ok: true }
}

export function signOut() {
  setSession(null)
}
