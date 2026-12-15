<script setup lang="ts">
import type { MovieSort } from '../types/movie'

defineProps<{
  genres: string[]
  years: number[]
  search: string
  genre: string | null
  year: number | null
  sort: MovieSort
}>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:genre': [value: string | null]
  'update:year': [value: number | null]
  'update:sort': [value: MovieSort]
  reset: []
}>()

const sortOptions: { title: string; value: MovieSort }[] = [
  { title: 'Najlepšie hodnotené', value: 'rating' },
  { title: 'Najnovšie filmy', value: 'year' },
  { title: 'Názov A – Z', value: 'title' },
]
</script>

<template>
  <v-card color="surface" rounded="lg" elevation="0" class="movie-filters">
    <v-text-field
      :model-value="search"
      label="Vyhľadať film"
      placeholder="Zadaj názov filmu..."
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      density="comfortable"
      clearable
      hide-details
      @update:model-value="emit('update:search', $event ?? '')"
    />

    <div class="filter-grid">
      <v-select
        :model-value="genre"
        :items="genres"
        label="Žáner"
        placeholder="Všetky žánre"
        prepend-inner-icon="mdi-movie-open-outline"
        variant="outlined"
        density="comfortable"
        clearable
        hide-details
        @update:model-value="emit('update:genre', $event)"
      />

      <v-select
        :model-value="year"
        :items="years"
        label="Rok vydania"
        placeholder="Všetky roky"
        prepend-inner-icon="mdi-calendar"
        variant="outlined"
        density="comfortable"
        clearable
        hide-details
        @update:model-value="emit('update:year', $event)"
      />

      <v-select
        :model-value="sort"
        :items="sortOptions"
        label="Zoradiť podľa"
        prepend-inner-icon="mdi-sort"
        variant="outlined"
        density="comfortable"
        hide-details
        @update:model-value="emit('update:sort', $event)"
      />

      <v-btn
        variant="outlined"
        prepend-icon="mdi-filter-remove-outline"
        class="reset-button"
        @click="emit('reset')"
      >
        Vymazať filtre
      </v-btn>
    </div>
  </v-card>
</template>

<style scoped>
.movie-filters {
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  align-items: center;
  gap: 16px;
  margin-top: 20px;
}

.reset-button {
  min-height: 48px;
}

@media (max-width: 960px) {
  .filter-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .movie-filters {
    padding: 16px;
  }

  .filter-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
