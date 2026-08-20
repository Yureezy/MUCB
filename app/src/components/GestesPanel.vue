<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import { MOVES, fig, pendingOpenMove } from '../moves'

const open = reactive({})
const moveRefs = {}
function setMoveRef(id, el) {
  if (el) moveRefs[id] = el
}

function toggle(id) {
  open[id] = !open[id]
}

onMounted(() => {
  if (pendingOpenMove.value) {
    const id = pendingOpenMove.value
    open[id] = true
    pendingOpenMove.value = null
    nextTick(() => {
      moveRefs[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
})
</script>

<template>
  <div class="card">
    <h3>Comment faire chaque exercice</h3>
    <p class="meta">Touche un nom pour ouvrir</p>
    <p>Schémas de profil, départ et position finale. Les erreurs fréquentes sont en rouge — ce sont elles qui blessent, pas la charge.</p>
  </div>
  <div>
    <div v-for="m in MOVES" :key="m.id" class="move" :ref="(el) => setMoveRef(m.id, el)">
      <button class="move-btn" type="button" :aria-expanded="!!open[m.id]" @click="toggle(m.id)">
        <b>{{ m.name }}</b><i>{{ m.tag }}</i>
      </button>
      <div class="move-body" :data-open="open[m.id] ? '' : null">
        <div class="frames">
          <div v-for="(f, i) in m.frames" :key="i" class="frame">
            <div v-html="fig(f.p)"></div>
            <span>{{ f.label }}</span>
          </div>
        </div>
        <p>{{ m.intro }}</p>
        <h4>Comment faire</h4>
        <ol>
          <li v-for="(s, i) in m.steps" :key="i">{{ s }}</li>
        </ol>
        <h4>Points de contrôle</h4>
        <ul>
          <li v-for="(c, i) in m.cues" :key="i">{{ c }}</li>
        </ul>
        <h4>Erreurs fréquentes</h4>
        <ul class="errors">
          <li v-for="(e, i) in m.errors" :key="i">{{ e }}</li>
        </ul>
        <div class="startbox"><b>Note pratique</b>{{ m.start }}</div>
      </div>
    </div>
  </div>
</template>
