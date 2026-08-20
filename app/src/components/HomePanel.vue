<script setup>
import { inject } from 'vue'
import { PRESETS, DEFAULT_THEME, acc, bg, setTheme, resetTheme } from '../composables/useTheme'
import { profileKey } from '../composables/useAuth'

const goto = inject('goto')

function pickPreset(p) {
  setTheme(p.acc, p.bg, p)
}
function fromPickers(event) {
  const accInput = document.getElementById('c-acc')
  const bgInput = document.getElementById('c-bg')
  setTheme(accInput.value, bgInput.value, null)
}
function reset() {
  resetTheme()
}
function wipe() {
  try {
    localStorage.removeItem(profileKey())
  } catch (e) {
    /* stockage indisponible : rien à effacer */
  }
  // Le formulaire "Mon profil" n'est pas encore porté (Sub-spec C) — pour l'instant
  // ceci efface bien les données stockées, sans pouvoir vider des champs qui n'existent pas ici.
}
</script>

<template>
  <div class="card">
    <p class="lede">
      Un carnet d'entraînement pour gagner de la détente et des appuis au basket, calibré sur tes mesures et fondé
      sur ce que dit la recherche — pas sur ce que promettent les programmes en ligne.
    </p>
    <p>
      Tout ce que tu vois ici s'adapte à ta taille, ton poids et ton niveau de force. Deux personnes différentes n'y
      trouveront pas les mêmes objectifs de charge, ni les mêmes volumes de saut, ni les mêmes priorités.
    </p>
    <div class="ctas">
      <button class="cta" type="button" @click="goto('moi')">Renseigner mon profil</button>
      <button class="cta ghost" type="button" @click="goto('debut')">Je débute</button>
    </div>
  </div>

  <div class="card">
    <h3>Comment s'en servir</h3>
    <p class="meta">Quatre étapes</p>
    <ol class="tight">
      <li><b>Renseigne ton profil.</b> Taille, poids, force actuelle. Tout le reste du site se recalibre à partir de là.</li>
      <li>
        <b>Situe-toi.</b> L'onglet Force-vitesse te dit quelle qualité te bloque : la force pure, l'élasticité ou la
        réactivité. Trois athlètes avec la même détente peuvent avoir besoin de trois programmes opposés.
      </li>
      <li>
        <b>Suis le plan.</b> Douze semaines en trois blocs, avec les charges et les volumes semaine par semaine. Une
        version allégée de huit semaines existe pour les débutants.
      </li>
      <li><b>Reteste toutes les quatre semaines.</b> Mêmes conditions à chaque fois. C'est la seule façon de savoir si ça marche.</li>
    </ol>
  </div>

  <div class="card">
    <h3>Ce qu'il y a dedans</h3>
    <p class="meta">Navigation</p>
    <ul class="nav-list">
      <li><button type="button" @click="goto('moi')"><b>Mon profil</b><span>Tes mesures, tes objectifs de charge, et l'écart qui te sépare du cercle.</span></button></li>
      <li><button type="button" @click="goto('debut')"><b>Débuter</b><span>Programme d'accès de 8 semaines, lexique, et les conseils courants à écarter.</span></button></li>
      <li><button type="button" @click="goto('profil')"><b>Force-vitesse</b><span>Trois diagnostics à partir de tes sauts pour trouver ton facteur limitant.</span></button></li>
      <li><button type="button" @click="goto('plan')"><b>Plan 12 semaines</b><span>Accumulation, intensification, expression. Version intersaison et version en saison.</span></button></li>
      <li><button type="button" @click="goto('seance')"><b>Séance</b><span>Les quatre séances types, avec les séries à cocher au fur et à mesure.</span></button></li>
      <li><button type="button" @click="goto('gestes')"><b>Gestes</b><span>Dix exercices expliqués avec schémas, points de contrôle et erreurs fréquentes.</span></button></li>
      <li><button type="button" @click="goto('chrono')"><b>Chrono</b><span>Minuteur de repos et compteur de contacts au sol.</span></button></li>
      <li><button type="button" @click="goto('appuis')"><b>Appuis</b><span>Changement de direction, décélération, test 505.</span></button></li>
      <li><button type="button" @click="goto('corps')"><b>Corps</b><span>Prise de masse, protéines, récupération.</span></button></li>
      <li><button type="button" @click="goto('genou')"><b>Genou</b><span>Contrôle quotidien du tendon rotulien et gestion de la charge.</span></button></li>
      <li><button type="button" @click="goto('tests')"><b>Tests</b><span>La batterie complète et le protocole pour la passer proprement.</span></button></li>
    </ul>
  </div>

  <div class="card">
    <h3>Ce que ce site n'est pas</h3>
    <p class="meta">Pour situer</p>
    <p>
      Ce n'est pas un programme miracle. Les gains réels sur la détente sont de l'ordre de quelques centimètres par
      cycle de douze semaines, et il faut au minimum dix semaines et une vingtaine de séances avant que quoi que ce
      soit de significatif apparaisse. Les promesses de vingt-cinq centimètres en huit semaines relèvent du marketing.
    </p>
    <p>Ce n'est pas non plus un avis médical. Une douleur qui s'installe se fait examiner par un professionnel, pas gérer avec une page web.</p>
    <p>Enfin, un coach en chair et en os qui corrige ton squat en direct vaudra toujours mieux qu'un écran. Ce carnet sert à structurer et à mesurer, pas à remplacer un œil extérieur.</p>
  </div>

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
