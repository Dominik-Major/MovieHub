<script setup lang="ts">
const technologies = [
  'Vue.js 3',
  'Composition API',
  'TypeScript',
  'Vue Router',
  'Pinia',
  'Vuetify',
  'HTML5',
  'CSS3',
  'Vite',
  'LocalStorage',
]
</script>

<template>
  <section class="page-container">
    <h1 class="page-title">O projekte</h1>

    <p class="page-description">
      MovieHub – semestrálny projekt z predmetu Frontendové technológie.
    </p>

    <v-card color="surface" class="pa-6 mb-6" rounded="lg">
      <h2 class="text-h5 mb-4">Čo je MovieHub?</h2>

      <p class="about-text">
        MovieHub je webová aplikácia určená na prehliadanie filmov, vyhľadávanie informácií a
        vytváranie vlastného zoznamu obľúbených filmov. Cieľom projektu je demonštrovať možnosti
        frameworku Vue.js pri tvorbe moderných frontendových aplikácií.
      </p>
    </v-card>

    <v-card color="surface" class="pa-6 mb-6" rounded="lg">
      <h2 class="text-h5 mb-4">Použité technológie</h2>

      <div class="d-flex flex-wrap ga-2">
        <v-chip
          v-for="technology in technologies"
          :key="technology"
          color="primary"
          variant="tonal"
        >
          {{ technology }}
        </v-chip>
      </div>
    </v-card>

    <v-card color="surface" class="pa-6" rounded="lg">
      <h2 class="text-h5 mb-4">Autor projektu</h2>

      <p class="mb-2">Dominik Major</p>

      <p class="text-medium-emphasis mb-4">Predmet: Frontendové technológie</p>

      <v-btn
        href="https://github.com/Dominik-Major/MovieHub"
        target="_blank"
        rel="noopener noreferrer"
        prepend-icon="mdi-github"
        color="primary"
        variant="outlined"
      >
        GitHub repozitár
      </v-btn>
    </v-card>
  </section>
</template>

<style scoped>
.about-text {
  line-height: 1.8;
  color: rgb(var(--v-theme-secondary));
}
</style>
