<script setup lang="ts">
import { useFavoritesStore } from '../stores/favorites'
import MovieGrid from '../components/MovieGrid.vue'

const favoritesStore = useFavoritesStore()
</script>

<template>
  <section class="page-container">
    <h1 class="page-title">Obľúbené filmy</h1>

    <p class="page-description">Všetky tvoje obľúbené filmy na jednom mieste.</p>

    <template v-if="favoritesStore.favoritesCount > 0">
      <div class="favorites-summary">
        <v-icon icon="mdi-heart" color="red-lighten-1" size="22" />

        <span>
          Počet obľúbených filmov:
          <strong>{{ favoritesStore.favoritesCount }}</strong>
        </span>
      </div>

      <MovieGrid :movies="favoritesStore.favoriteMovies" />
    </template>

    <div v-else class="empty-favorites">
      <v-icon icon="mdi-heart-outline" color="primary" size="64" />

      <h2>Zatiaľ nemáš obľúbené filmy</h2>

      <p>Objav filmy v našom katalógu a kliknutím na srdiečko si ich pridaj medzi obľúbené.</p>

      <v-btn
        :to="{ name: 'movies' }"
        color="primary"
        prepend-icon="mdi-movie-search-outline"
        size="large"
      >
        Prehliadať filmy
      </v-btn>
    </div>
  </section>
</template>

<style scoped>
.favorites-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 32px 0 24px;
  color: rgb(var(--v-theme-secondary));
}

.favorites-summary strong {
  color: rgb(var(--v-theme-primary));
}

.empty-favorites {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 64px 24px;
  margin-top: 32px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  text-align: center;
}

.empty-favorites h2 {
  font-size: 1.5rem;
  font-weight: 700;
}

.empty-favorites p {
  max-width: 480px;
  color: rgb(var(--v-theme-secondary));
  line-height: 1.7;
}

.empty-favorites .v-btn {
  margin-top: 8px;
}
</style>
