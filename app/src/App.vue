<script setup>
import { ref, computed, provide, onMounted, onUnmounted } from 'vue'
import { NAV, labelFor } from './nav'
import { initTheme } from './composables/useTheme'
import { session, currentUser, signOut } from './composables/useAuth'
import { whoami } from './composables/useProfile'
import AuthModal from './components/AuthModal.vue'
import HomePanel from './components/HomePanel.vue'
import MonProfilPanel from './components/MonProfilPanel.vue'
import DebutPanel from './components/DebutPanel.vue'
import ForceVitessePanel from './components/ForceVitessePanel.vue'
import PlanPanel from './components/PlanPanel.vue'
import SeancePanel from './components/SeancePanel.vue'
import GestesPanel from './components/GestesPanel.vue'
import ChronoPanel from './components/ChronoPanel.vue'
import AppuisPanel from './components/AppuisPanel.vue'
import CorpsPanel from './components/CorpsPanel.vue'
import GenouPanel from './components/GenouPanel.vue'
import TestsPanel from './components/TestsPanel.vue'
import TirPanel from './components/TirPanel.vue'
import DribblePanel from './components/DribblePanel.vue'
import PassePanel from './components/PassePanel.vue'
import EcransPanel from './components/EcransPanel.vue'
import DefensePanel from './components/DefensePanel.vue'
import RebondPanel from './components/RebondPanel.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import StubPanel from './components/StubPanel.vue'

const currentTab = ref('home')
const openMenu = ref(null)
const menuPos = ref({ top: 0, left: 0 })
const authModal = ref(null)

const currentLabel = computed(() => labelFor(currentTab.value))
const displayName = computed(() => {
  const u = currentUser()
  return (u && u.name ? u.name : session.value || '').slice(0, 12)
})

function groupContains(entry, tabId) {
  return !!entry.children && entry.children.some((c) => c.id === tabId)
}

function goto(id) {
  currentTab.value = id
  openMenu.value = null
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function toggleMenu(ev, groupId) {
  ev.stopPropagation()
  if (openMenu.value === groupId) {
    openMenu.value = null
    return
  }
  // nav.main scrolls horizontally (overflow-x:auto), which per the CSS spec forces
  // overflow-y to auto too — so an absolutely-positioned dropdown inside it gets
  // clipped/invisible. Escape that box with position:fixed at the trigger's own coords.
  const rect = ev.currentTarget.getBoundingClientRect()
  menuPos.value = { top: rect.bottom, left: rect.left }
  openMenu.value = groupId
}
function closeMenus() {
  openMenu.value = null
}
function doLogout() {
  signOut()
  goto('home')
}
function onAuthenticated({ signup }) {
  if (signup) goto('moi')
}

function onDocumentClick(ev) {
  if (!ev.target.closest('.grp')) closeMenus()
}
function onKeydown(ev) {
  if (ev.key === 'Escape') {
    closeMenus()
    authModal.value?.close()
  }
}

onMounted(() => {
  initTheme()
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})

provide('goto', goto)
</script>

<template>
  <div class="rail" aria-hidden="true"></div>
  <div class="wrap">
    <div class="bar">
      <button class="logo" type="button" aria-label="Accueil Verticale — MUCB" @click="goto('home')">
        <svg viewBox="0 0 18 28" aria-hidden="true">
          <line x1="11" y1="1" x2="11" y2="27" stroke="currentColor" stroke-width="2" />
          <g stroke="currentColor" stroke-width="2">
            <line x1="3" y1="4" x2="11" y2="4" /><line x1="7" y1="9" x2="11" y2="9" />
            <line x1="3" y1="14" x2="11" y2="14" /><line x1="7" y1="19" x2="11" y2="19" />
            <line x1="3" y1="24" x2="11" y2="24" />
          </g>
          <line x1="17" y1="2" x2="14" y2="26" stroke="var(--accent2)" stroke-width="2.5" stroke-linecap="round" />
        </svg>
        <b>Verticale</b>
      </button>

      <nav class="main" aria-label="Navigation">
        <button class="tab" role="tab" :aria-selected="currentTab === 'home'" @click="goto('home')">Accueil</button>

        <span v-for="group in NAV.filter((e) => e.children)" :key="group.id" class="grp">
          <button
            class="tab"
            type="button"
            aria-haspopup="true"
            :aria-expanded="openMenu === group.id"
            :data-in="groupContains(group, currentTab) ? '' : null"
            @click="toggleMenu($event, group.id)"
          >
            {{ group.label }}
          </button>
          <span
            class="menu"
            :data-open="openMenu === group.id ? '' : null"
            :style="openMenu === group.id ? { position: 'fixed', top: menuPos.top + 'px', left: menuPos.left + 'px' } : null"
          >
            <button
              v-for="child in group.children"
              :key="child.id"
              class="tab"
              role="tab"
              :aria-selected="currentTab === child.id"
              @click="goto(child.id)"
            >
              {{ child.label }}
            </button>
          </span>
        </span>

        <button class="tab" role="tab" :aria-selected="currentTab === 'debut'" @click="goto('debut')">Débuter</button>
      </nav>

      <button
        class="icon-btn"
        type="button"
        aria-label="Paramètres"
        :aria-pressed="currentTab === 'parametres'"
        @click="goto('parametres')"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.8" />
          <circle cx="12" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
          <g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <line x1="18" y1="12" x2="20.5" y2="12" />
            <line x1="16.24" y1="16.24" x2="18.01" y2="18.01" />
            <line x1="12" y1="18" x2="12" y2="20.5" />
            <line x1="7.76" y1="16.24" x2="5.99" y2="18.01" />
            <line x1="6" y1="12" x2="3.5" y2="12" />
            <line x1="7.76" y1="7.76" x2="5.99" y2="5.99" />
            <line x1="12" y1="6" x2="12" y2="3.5" />
            <line x1="16.24" y1="7.76" x2="18.01" y2="5.99" />
          </g>
        </svg>
      </button>

      <div class="authbar">
        <template v-if="session">
          <button class="me" type="button" @click="goto('moi')">{{ displayName }}</button>
          <button class="lin" type="button" @click="doLogout">Sortir</button>
        </template>
        <template v-else>
          <button class="lin" type="button" @click="authModal.open('login')">Connexion</button>
          <button class="reg" type="button" @click="authModal.open('signup')">Inscription</button>
        </template>
      </div>
    </div>

    <div class="whoami"><b>{{ whoami.name }}</b>{{ whoami.rest }}</div>

    <section class="panel" data-active role="tabpanel">
      <HomePanel v-if="currentTab === 'home'" />
      <MonProfilPanel v-else-if="currentTab === 'moi'" />
      <ForceVitessePanel v-else-if="currentTab === 'profil'" />
      <PlanPanel v-else-if="currentTab === 'plan'" />
      <SeancePanel v-else-if="currentTab === 'seance'" />
      <GestesPanel v-else-if="currentTab === 'gestes'" />
      <ChronoPanel v-else-if="currentTab === 'chrono'" />
      <AppuisPanel v-else-if="currentTab === 'appuis'" />
      <CorpsPanel v-else-if="currentTab === 'corps'" />
      <GenouPanel v-else-if="currentTab === 'genou'" />
      <TestsPanel v-else-if="currentTab === 'tests'" />
      <TirPanel v-else-if="currentTab === 'tir'" />
      <DribblePanel v-else-if="currentTab === 'dribble'" />
      <PassePanel v-else-if="currentTab === 'passe'" />
      <EcransPanel v-else-if="currentTab === 'ecrans'" />
      <DefensePanel v-else-if="currentTab === 'defense'" />
      <RebondPanel v-else-if="currentTab === 'rebond'" />
      <DebutPanel v-else-if="currentTab === 'debut'" />
      <SettingsPanel v-else-if="currentTab === 'parametres'" />
      <StubPanel v-else :title="currentLabel" />
    </section>
  </div>

  <AuthModal ref="authModal" @authenticated="onAuthenticated" />
</template>
