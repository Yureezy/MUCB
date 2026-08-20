<script setup>
import { ref, computed, inject } from 'vue'
import { SESSIONS } from '../sessions'
import { pendingOpenMove } from '../moves'

const goto = inject('goto')
const current = ref(0)
const session = computed(() => SESSIONS[current.value])

// Set-completion dots aren't persisted in the original either — reset per session pick.
const dots = ref(SESSIONS[0].ex.map((e) => Array(e.s).fill(false)))

function selectSession(i) {
  current.value = i
  dots.value = SESSIONS[i].ex.map((e) => Array(e.s).fill(false))
}
function toggleDot(exIndex, dotIndex) {
  dots.value[exIndex][dotIndex] = !dots.value[exIndex][dotIndex]
}
function openMove(id) {
  pendingOpenMove.value = id
  goto('gestes')
}
</script>

<template>
  <div class="picker">
    <button
      v-for="(s, i) in SESSIONS"
      :key="s.key"
      class="pick"
      type="button"
      :aria-pressed="i === current"
      @click="selectSession(i)"
    >
      <b>{{ s.name }}</b><span>{{ s.tag }}</span>
    </button>
  </div>
  <div class="card">
    <h3>{{ session.name }}</h3>
    <p class="meta">{{ session.tag }}</p>
    <p>{{ session.note }}</p>
    <div v-for="(e, ei) in session.ex" :key="ei" class="ex">
      <div class="ex-head">
        <span class="ex-name">{{ e.n }}</span>
        <span class="ex-dose">{{ e.d }}</span>
      </div>
      <p class="ex-note">{{ e.note }}</p>
      <button v-if="e.m" class="ex-link" type="button" @click="openMove(e.m)">Comment faire ?</button>
      <div class="dots">
        <button
          v-for="(on, di) in dots[ei]"
          :key="di"
          class="dot"
          type="button"
          :aria-pressed="on"
          :aria-label="'Série ' + (di + 1)"
          @click="toggleDot(ei, di)"
        ></button>
      </div>
    </div>
  </div>
</template>
