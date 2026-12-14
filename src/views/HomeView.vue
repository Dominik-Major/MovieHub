<script setup lang="ts">
import { computed } from 'vue'

import { useMovieStore } from '../stores/movies'

import MovieHero from '../components/MovieHero.vue'
import MovieGrid from '../components/MovieGrid.vue'

const movieStore = useMovieStore()

const heroMovie = computed(() => movieStore.featuredMovies[0] ?? movieStore.movies[0])
</script>

<template>
  <div class="page-container">
    <MovieHero v-if="heroMovie" :movie="heroMovie" />

    <section class="movie-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Odporúčané filmy</h2>

          <p class="section-description">Filmy, ktoré by ti nemali uniknúť.</p>
        </div>

        <v-btn to="/movies" color="primary" variant="text" append-icon="mdi-arrow-right">
          Všetky filmy
        </v-btn>
      </div>

      <MovieGrid :movies="movieStore.featuredMovies" />
    </section>

    <section class="movie-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Najlepšie hodnotené filmy</h2>

          <p class="section-description">Najvyššie hodnotené filmy v našom katalógu.</p>
        </div>

        <v-btn to="/movies" color="primary" variant="text" append-icon="mdi-arrow-right">
          Všetky filmy
        </v-btn>
      </div>

      <MovieGrid :movies="movieStore.topRatedMovies" />
    </section>

    <section class="catalog-banner">
      <v-icon icon="mdi-movie-search-outline" color="primary" size="48" />

      <h2>Objav svoj ďalší obľúbený film</h2>

      <p>
        Prehliadaj {{ movieStore.movies.length }} filmov z {{ movieStore.genres.length }} rôznych
        žánrov.
      </p>

      <v-btn to="/movies" color="primary" size="large" append-icon="mdi-arrow-right">
        Prehliadať katalóg
      </v-btn>
    </section>
  </div>
</template>

<style scoped>
.movie-section {
  margin-top: 48px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.section-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.section-description {
  color: rgb(var(--v-theme-secondary));
  font-size: 0.9rem;
}

.catalog-banner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  margin: 48px 0 16px;
  padding: 40px 24px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
}

.catalog-banner p {
  color: rgb(var(--v-theme-secondary));
}

@media (max-width: 600px) {
  .section-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .section-title {
    font-size: 1.3rem;
  }

  .movie-section {
    margin-top: 32px;
  }
}
</style>
