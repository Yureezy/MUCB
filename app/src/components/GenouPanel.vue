<script setup>
import { ref, computed } from 'vue'

const pain = ref(0)

const flagClass = computed(() => {
  const v = pain.value
  return v <= 3 ? 'flag ok' : 'flag'
})
const flagHtml = computed(() => {
  const v = pain.value
  if (v === 0) return '<b>Feu vert</b>Séance normale. Continue à monter le volume par paliers.'
  if (v <= 3) {
    return "<b>Acceptable</b>Tu peux charger, sans augmenter le volume aujourd'hui. Le seuil retenu est 3 sur 10 : en dessous, le tendon encaisse."
  }
  if (v <= 5) {
    return '<b>Prudence</b>Coupe la pliométrie du jour. Garde la force lourde à amplitude réduite et les isométries, qui soulagent souvent la douleur.'
  }
  return "<b>Stop sur les sauts</b>Pas de pliométrie ni de drop jump. Isométries seulement. Si ça dure ou que ça grimpe, va voir un kiné."
})
</script>

<template>
  <div class="card">
    <h3>Contrôle avant séance</h3>
    <p class="meta">Squat unipodal sur plan incliné</p>
    <p>Descente lente sur une jambe, pied sur une pente à 25°. Note la douleur sous la rotule de 0 à 10 — c'est le meilleur indicateur quotidien de la façon dont ton tendon encaisse la charge.</p>
    <input v-model.number="pain" type="range" min="0" max="10" aria-label="Niveau de douleur de 0 à 10" />
    <div class="pain-out"><span>{{ pain }}</span><span style="font-size: 15px; color: var(--ink-soft)"> / 10</span></div>
    <div :class="flagClass" v-html="flagHtml"></div>
  </div>
  <div class="card">
    <h3>La règle des 20 %</h3>
    <p class="meta">Montée en charge</p>
    <p>La tendinopathie rotulienne arrive presque toujours après une hausse brutale du volume de sauts. Jusqu'à un athlète d'élite sur cinq y passe au cours de sa carrière, et le basket est en tête de liste.</p>
    <ul class="tight">
      <li>Pas plus de 20 % de contacts en plus d'une semaine sur l'autre — le plan des trois blocs respecte cette pente.</li>
      <li>Isométries quadriceps à chaque séance de force : 5 × 45 s.</li>
      <li>Le repos complet n'est pas la solution : un tendon totalement déchargé perd sa capacité de charge. On réduit, on ne supprime pas.</li>
      <li>Douleur qui persiste plusieurs jours ou qui monte séance après séance : tu vois un kiné.</li>
    </ul>
    <h4>Si la douleur est déjà installée</h4>
    <p>Les protocoles de charge progressive fonctionnent : isométries, excentrique, et travail lourd et lent se valent globalement en efficacité. Le point commun, c'est la charge maintenue et progressive, pas l'arrêt. Le suivi se fait avec le test du squat unipodal ci-dessus, quotidiennement.</p>
  </div>
</template>
