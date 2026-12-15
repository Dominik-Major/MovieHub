<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMovieStore } from '../stores/movies'

import MovieDetails from '../components/MovieDetails.vue'
import MovieGrid from '../components/MovieGrid.vue'

const route = useRoute()
const movieStore = useMovieStore()

const movie = computed(() => movieStore.getMovieById(Number(route.params.id)))

const relatedMovies = computed(() => {
  const currentMovie = movie.value

  if (!currentMovie) {
    return []
  }

  return movieStore.movies
    .filter(
      (item) =>
        item.id !== currentMovie.id &&
        item.genres.some((genre) => currentMovie.genres.includes(genre)),
    )
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)
})
</script>

<template>
  <section class="page-container">
    <v-btn :to="{ name: 'movies' }" variant="text" prepend-icon="mdi-arrow-left" class="mb-6">
      Späť na filmy
    </v-btn>

    <template v-if="movie">
      <MovieDetails :movie="movie" />

      <section v-if="relatedMovies.length" class="related-section">
        <h2 class="related-title">Podobné filmy</h2>

        <p class="related-description">Ďalšie filmy, ktoré by ťa mohli zaujať.</p>

        <MovieGrid :movies="relatedMovies" />
      </section>
    </template>

    <v-card v-else color="surface" rounded="lg" elevation="0" class="not-found">
      <v-icon icon="mdi-movie-search-outline" color="secondary" size="72" class="mb-5" />

      <h1 class="page-title">Film sa nenašiel</h1>

      <p class="page-description">Požadovaný film neexistuje alebo bol odstránený.</p>

      <v-btn :to="{ name: 'movies' }" color="primary" prepend-icon="mdi-movie-outline" class="mt-4">
        Prehliadať katalóg
      </v-btn>
    </v-card>
  </section>
</template>

<style scoped>
.related-section {
  margin-top: 56px;
}

.related-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.related-description {
  color: rgb(var(--v-theme-secondary));
  margin-bottom: 28px;
}

.not-found {
  padding: 64px 24px;
  text-align: center;
}

@media (max-width: 600px) {
  .related-section {
    margin-top: 32px;
  }

  .not-found {
    padding: 40px 20px;
  }
}
</style>
