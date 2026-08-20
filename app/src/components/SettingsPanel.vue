<script setup>
import { PRESETS, acc, bg, setTheme, resetTheme } from '../composables/useTheme'
import { wipeProfile } from '../composables/useProfile'

function pickPreset(p) {
  setTheme(p.acc, p.bg, p)
}
function fromPickers() {
  const accInput = document.getElementById('c-acc')
  const bgInput = document.getElementById('c-bg')
  setTheme(accInput.value, bgInput.value, null)
}
function reset() {
  resetTheme()
}
function wipe() {
  wipeProfile()
}
</script>

<template>
  <div class="card">
    <h3>Couleurs du club — MUCB</h3>
    <p class="meta">Charte graphique</p>
    <p>Choisis une couleur d'accent et une couleur de fond : tout le site se recolore, schémas compris. Le réglage vaut pour cet appareil, quel que soit le joueur connecté.</p>
    <div class="swatches">
      <button
        v-for="p in PRESETS"
        :key="p.n"
        type="button"
        :title="p.n"
        :aria-label="'Thème ' + p.n"
        :aria-pressed="p.acc === acc && p.bg === bg"
        :style="{ background: p.surf || p.bg }"
        @click="pickPreset(p)"
      >
        <i :style="{ background: p.acc }"></i>
        <u v-if="p.a2" :style="{ background: p.a2 }"></u>
      </button>
    </div>
    <div class="fields" style="margin-top: 14px">
      <div class="field">
        <label for="c-acc">Accent</label>
        <input id="c-acc" type="color" :value="acc" @input="fromPickers" />
      </div>
      <div class="field">
        <label for="c-bg">Fond</label>
        <input id="c-bg" type="color" :value="bg" @input="fromPickers" />
      </div>
    </div>
    <button class="cta ghost" type="button" @click="reset">Revenir au thème par défaut</button>
  </div>

  <div class="card">
    <h3>Tes données</h3>
    <p class="meta">Où elles vont</p>
    <p>Tout ce que tu saisis reste dans le navigateur de cet appareil. Rien n'est envoyé nulle part, il n'y a ni compte ni serveur. Conséquence : tes données ne suivent pas d'un téléphone à l'autre, et effacer les données du navigateur les efface aussi.</p>
    <button class="cta ghost" type="button" @click="wipe">Effacer mes données</button>
  </div>
</template>
