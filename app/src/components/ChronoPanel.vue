<script setup>
import { ref, computed, onUnmounted } from 'vue'

const total = ref(180)
const left = ref(180)
const running = ref(false)
let tick = null

const clockText = computed(() => {
  const m = Math.floor(left.value / 60)
  const s = left.value % 60
  return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s
})

function beep() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    const ctx = new AC()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'square'
    o.frequency.value = 880
    g.gain.setValueAtTime(0.14, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
    o.connect(g)
    g.connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + 0.5)
  } catch (e) {
    /* audio indisponible : le retour vibreur suffit */
  }
  if (navigator.vibrate) navigator.vibrate([200, 90, 200])
}
function stopT() {
  running.value = false
  clearInterval(tick)
  tick = null
}
function toggleStartStop() {
  if (running.value) {
    stopT()
    return
  }
  if (left.value === 0) left.value = total.value
  running.value = true
  tick = setInterval(() => {
    left.value--
    if (left.value <= 0) {
      left.value = 0
      stopT()
      beep()
    }
  }, 1000)
}
function resetClock() {
  stopT()
  left.value = total.value
}
function setPreset(sec) {
  stopT()
  total.value = sec
  left.value = sec
}
onUnmounted(() => clearInterval(tick))

const contacts = ref(0)
const contactsFillPct = computed(() => Math.min(100, (contacts.value / 128) * 100))
const contactsLabel = computed(() => {
  if (contacts.value === 0) return 'Zone haute 50–80. La zone hachurée, c\'est le trop-plein.'
  if (contacts.value < 40) return `Encore ${40 - contacts.value} contacts pour atteindre la cible du bloc 1.`
  if (contacts.value <= 80) return 'Dans la zone. Arrête-toi dès que la hauteur baisse.'
  return 'Au-dessus de 80 : chaque contact charge le tendon sans rien apporter.'
})
</script>

<template>
  <div class="timer">
    <h3>Repos entre séries</h3>
    <div class="clock" :class="{ done: left === 0 }">{{ clockText }}</div>
    <div class="presets">
      <button type="button" @click="setPreset(45)">45 s</button>
      <button type="button" @click="setPreset(90)">90 s</button>
      <button type="button" @click="setPreset(180)">3 min</button>
      <button type="button" @click="setPreset(240)">4 min</button>
      <button class="go" type="button" @click="toggleStartStop">{{ running ? 'Pause' : 'Démarrer' }}</button>
      <button type="button" @click="resetClock">Remettre</button>
    </div>
  </div>
  <div class="card">
    <h3>Quel repos pour quoi</h3>
    <p class="meta">Repères</p>
    <ul class="tight">
      <li><b>45 s</b> — isométries, accessoires légers, mobilité.</li>
      <li><b>90 s</b> — assistance, unilatéral, mollets.</li>
      <li><b>3 min</b> — squat lourd, série à série ; et entre la charge et les sauts en complex training.</li>
      <li><b>4 min</b> — séries au-delà de 87 %, et entre deux blocs complets de complex.</li>
    </ul>
    <p style="margin-top: 12px">Sur les sauts pliométriques purs, 45 à 60 secondes suffisent entre séries : la fatigue à éviter est nerveuse, pas métabolique.</p>
  </div>
  <div class="card">
    <h3>Contacts au sol</h3>
    <p class="meta">Volume pliométrique — séance</p>
    <p>Un contact = une réception. La cible dépend du bloc : 40-50 en accumulation, 55-65 en intensification, 70-80 en expression. Au-delà de 80, la fatigue dégrade la qualité et charge le tendon pour rien.</p>
    <div class="counter">
      <div class="count-val">{{ contacts }}</div>
      <div class="count-btns">
        <button type="button" aria-label="Retirer un contact" @click="contacts = Math.max(0, contacts - 1)">−</button>
        <button type="button" aria-label="Ajouter cinq contacts" @click="contacts += 5">+5</button>
        <button type="button" aria-label="Ajouter un contact" @click="contacts++">+1</button>
      </div>
    </div>
    <div class="band"><div class="band-fill" :style="{ width: contactsFillPct + '%' }"></div><div class="band-zone"></div></div>
    <p class="count-label">{{ contactsLabel }}</p>
  </div>
</template>
