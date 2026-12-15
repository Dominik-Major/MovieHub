<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMovieStore } from '../stores/movies'
import type { MovieSort } from '../types/movie'

import MovieGrid from '../components/MovieGrid.vue'
import MovieFilters from '../components/MovieFilters.vue'
import EmptyState from '../components/EmptyState.vue'

const movieStore = useMovieStore()

const search = ref('')
const selectedGenre = ref<string | null>(null)
const selectedYear = ref<number | null>(null)
const sortBy = ref<MovieSort>('rating')

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

const filteredMovies = computed(() => {
  const searchQuery = normalizeText(search.value)

  const result = movieStore.movies.filter((movie) => {
    const matchesSearch =
      normalizeText(movie.title).includes(searchQuery) ||
      normalizeText(movie.originalTitle).includes(searchQuery)

    const matchesGenre = selectedGenre.value === null || movie.genres.includes(selectedGenre.value)

    const matchesYear = selectedYear.value === null || movie.year === selectedYear.value

    return matchesSearch && matchesGenre && matchesYear
  })

  switch (sortBy.value) {
    case 'rating':
      return result.sort((a, b) => b.rating - a.rating)

    case 'year':
      return result.sort((a, b) => b.year - a.year)

    case 'title':
      return result.sort((a, b) => a.title.localeCompare(b.title, 'sk'))

    default:
      return result
  }
})

function resetFilters(): void {
  search.value = ''
  selectedGenre.value = null
  selectedYear.value = null
  sortBy.value = 'rating'
}
</script>

<template>
  <section class="page-container">
    <h1 class="page-title">Filmový katalóg</h1>

    <p class="page-description">Objav filmy podľa svojho vkusu a nájdi svoj ďalší obľúbený film.</p>

    <MovieFilters
      v-model:search="search"
      v-model:genre="selectedGenre"
      v-model:year="selectedYear"
      v-model:sort="sortBy"
      :genres="movieStore.genres"
      :years="movieStore.years"
      @reset="resetFilters"
    />

    <div class="results-header">
      <p>
        Nájdené filmy:
        <strong>{{ filteredMovies.length }}</strong>
        z {{ movieStore.movies.length }}
      </p>
    </div>

    <MovieGrid v-if="filteredMovies.length > 0" :movies="filteredMovies" />

    <EmptyState
      v-else
      title="Žiadne filmy sa nenašli"
      description="Skús zmeniť vyhľadávanie alebo nastavené filtre."
      icon="mdi-movie-search-outline"
      action-text="Vymazať filtre"
      @action="resetFilters"
    />
  </section>
</template>

<style scoped>
.results-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  color: #9ca3af;
  font-size: 0.95rem;
}

.results-header strong {
  color: rgb(var(--v-theme-primary));
  font-weight: 700;
}
</style>
