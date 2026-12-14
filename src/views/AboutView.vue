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
const tmdbLogo = `${import.meta.env.BASE_URL}images/branding/tmdb-logo.svg`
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
    <v-card color="surface" rounded="lg" elevation="0" class="tmdb-card">
      <h2>Zdroje a autorské práva</h2>

      <a
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
        class="tmdb-link"
      >
        <img :src="tmdbLogo" alt="The Movie Database (TMDB)" class="tmdb-logo" />
      </a>

      <p>Filmové plagáty sú poskytované prostredníctvom The Movie Database (TMDB).</p>

      <p>
        MovieHub je nekomerčný vzdelávací projekt. Autorské práva k filmovým plagátom patria ich
        príslušným vlastníkom.
      </p>

      <p class="tmdb-notice">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>

      <v-btn
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
        variant="outlined"
        prepend-icon="mdi-open-in-new"
      >
        Navštíviť TMDB
      </v-btn>
    </v-card>
  </section>
</template>

<style scoped>
.about-text {
  line-height: 1.8;
  color: rgb(var(--v-theme-secondary));
}
.tmdb-card {
  margin-top: 24px;
  padding: 24px;
}

.tmdb-card h2 {
  margin-bottom: 20px;
}

.tmdb-link {
  display: inline-block;
  margin-bottom: 20px;
}

.tmdb-logo {
  display: block;
  width: 180px;
  max-width: 100%;
  height: auto;
}

.tmdb-card p {
  color: rgb(var(--v-theme-secondary));
  line-height: 1.8;
  margin-bottom: 12px;
}

.tmdb-notice {
  font-style: italic;
  font-size: 0.9rem;
}

.tmdb-card .v-btn {
  margin-top: 8px;
}
</style>
