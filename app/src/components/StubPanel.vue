<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <div class="card">
    <h3>{{ title }}</h3>
    <p class="meta">À venir</p>
    <p>Cette section n'est pas encore portée depuis la version d'origine — le contenu arrive dans une prochaine étape.</p>
  </div>
</template>
