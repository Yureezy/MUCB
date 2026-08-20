<script setup>
import { ref, nextTick } from 'vue'
import { signin, signup } from '../composables/useAuth'

const isOpen = ref(false)
const mode = ref('login') // 'login' | 'signup'
const name = ref('')
const mail = ref('')
const pass = ref('')
const error = ref('')
const nameInput = ref(null)
const mailInput = ref(null)

const emit = defineEmits(['authenticated'])

function open(m) {
  mode.value = m || 'login'
  error.value = ''
  name.value = ''
  mail.value = ''
  pass.value = ''
  isOpen.value = true
  nextTick(() => {
    ;(mode.value === 'signup' ? nameInput.value : mailInput.value)?.focus()
  })
}
function close() {
  isOpen.value = false
  error.value = ''
}
function swap() {
  mode.value = mode.value === 'login' ? 'signup' : 'login'
  error.value = ''
}
async function submit() {
  error.value = ''
  const result = mode.value === 'signup' ? await signup(mail.value, pass.value, name.value) : await signin(mail.value, pass.value)
  if (result.error) {
    error.value = result.error
    return
  }
  const wasSignup = mode.value === 'signup'
  close()
  emit('authenticated', { signup: wasSignup })
}

defineExpose({ open, close })
</script>

<template>
  <div class="veil" :data-open="isOpen ? '' : null" @click.self="close">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button class="close" type="button" aria-label="Fermer" @click="close">&times;</button>
      <h3 id="auth-title">{{ mode === 'signup' ? 'Créer un compte' : 'Connexion' }}</h3>
      <p class="meta">{{ mode === 'signup' ? 'Un profil par joueur' : 'Retrouve ton profil' }}</p>
      <template v-if="mode === 'signup'">
        <label for="a-name">Prénom</label>
        <input id="a-name" ref="nameInput" v-model="name" type="text" autocomplete="off" @keydown.enter="submit" />
      </template>
      <label for="a-mail">Identifiant ou e-mail</label>
      <input
        id="a-mail"
        ref="mailInput"
        v-model="mail"
        type="text"
        autocomplete="username"
        inputmode="email"
        @keydown.enter="submit"
      />
      <label for="a-pass">Mot de passe</label>
      <input
        id="a-pass"
        v-model="pass"
        type="password"
        :autocomplete="mode === 'signup' ? 'new-password' : 'current-password'"
        @keydown.enter="submit"
      />
      <p class="err">{{ error }}</p>
      <button class="cta" type="button" style="width: 100%; margin-top: 2px" @click="submit">
        {{ mode === 'signup' ? 'Créer mon compte' : 'Se connecter' }}
      </button>
      <button class="swap" type="button" @click="swap">
        {{ mode === 'signup' ? 'Déjà un compte ? Se connecter' : 'Pas encore de compte ? Créer un compte' }}
      </button>
      <div class="notice">
        <b>À lire avant de choisir un mot de passe.</b> Ces comptes sont stockés dans ce navigateur, sur cet
        appareil. Ils servent à séparer les profils de plusieurs joueurs qui partagent le même écran — pas à
        protéger des données. N'importe qui ayant accès à cet appareil peut lire ce qui est enregistré. N'utilise
        donc jamais ici un mot de passe que tu utilises ailleurs.
      </div>
    </div>
  </div>
</template>
