<script setup lang="ts">
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'

const props = withDefaults(
  defineProps<{
    movieId: number
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const favoritesStore = useFavoritesStore()

const isFavorite = computed(() => favoritesStore.isFavorite(props.movieId))

const buttonLabel = computed(() =>
  isFavorite.value ? 'Odobrať z obľúbených' : 'Pridať medzi obľúbené',
)

const buttonIcon = computed(() => (isFavorite.value ? 'mdi-heart' : 'mdi-heart-outline'))

function toggleFavorite(): void {
  favoritesStore.toggleFavorite(props.movieId)
}
</script>

<template>
  <v-btn
    v-if="compact"
    :icon="buttonIcon"
    :aria-label="buttonLabel"
    :aria-pressed="isFavorite"
    :title="buttonLabel"
    size="small"
    variant="flat"
    class="favorite-icon-button"
    :class="{ 'is-favorite': isFavorite }"
    @click.stop.prevent="toggleFavorite"
  />

  <v-btn
    v-else
    :prepend-icon="buttonIcon"
    :color="isFavorite ? 'red-lighten-1' : 'primary'"
    :aria-pressed="isFavorite"
    variant="outlined"
    size="large"
    block
    @click.stop.prevent="toggleFavorite"
  >
    {{ buttonLabel }}
  </v-btn>
</template>

<style scoped>
.favorite-icon-button {
  background: rgba(15, 17, 23, 0.9) !important;
  color: #ffffff !important;
  transition:
    transform 0.2s ease,
    color 0.2s ease;
}

.favorite-icon-button.is-favorite {
  color: #ef5350 !important;
}

.favorite-icon-button:hover {
  color: #ef5350 !important;
  transform: scale(1.1);
}
</style>
