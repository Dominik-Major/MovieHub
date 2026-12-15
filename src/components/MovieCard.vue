<script setup lang="ts">
import type { Movie } from '../types/movie'
import { getMoviePoster } from '../utils/movieImage'
import FavoriteButton from './FavoriteButton.vue'

defineProps<{
  movie: Movie
}>()
</script>

<template>
  <div class="movie-card-wrapper">
    <v-card
      :to="{
        name: 'movie-detail',
        params: { id: movie.id },
      }"
      color="surface"
      rounded="lg"
      elevation="0"
      class="movie-card"
    >
      <div class="poster-wrapper">
        <v-img
          :src="getMoviePoster(movie.poster)"
          :alt="movie.title"
          :aspect-ratio="2 / 3"
          cover
          class="movie-poster"
        >
          <template #error>
            <div class="poster-placeholder">
              <v-icon icon="mdi-movie-outline" size="64" color="secondary" />

              <span>{{ movie.title }}</span>
            </div>
          </template>
        </v-img>

        <div class="rating-badge">
          <v-icon icon="mdi-star" color="primary" size="17" />

          <span>{{ movie.rating.toFixed(1) }}</span>
        </div>
      </div>

      <div class="movie-info">
        <h3 class="movie-title" :title="movie.title">
          {{ movie.title }}
        </h3>

        <div class="movie-meta">
          <span>{{ movie.year }}</span>

          <span>•</span>

          <span>{{ movie.duration }} min</span>
        </div>

        <p class="movie-genres">
          {{ movie.genres.join(' / ') }}
        </p>
      </div>
    </v-card>
    <FavoriteButton :movie-id="movie.id" compact class="favorite-button" />
  </div>
</template>

<style scoped>
.movie-card {
  height: 100%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.movie-card:hover {
  transform: translateY(-5px);
  border-color: rgb(var(--v-theme-primary));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.poster-wrapper {
  position: relative;
  overflow: hidden;
}

.movie-poster {
  background: #232733;
  transition: transform 0.3s ease;
}

.movie-card:hover .movie-poster {
  transform: scale(1.04);
}

.poster-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  text-align: center;
  color: rgb(var(--v-theme-secondary));
}

.rating-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  background: rgba(15, 17, 23, 0.9);
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 700;
}

.movie-info {
  padding: 14px;
}

.movie-title {
  font-size: 1rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 6px;
}

.movie-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgb(var(--v-theme-secondary));
  font-size: 0.85rem;
}

.movie-genres {
  margin-top: 6px;
  color: rgb(var(--v-theme-secondary));
  font-size: 0.8rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.movie-card-wrapper {
  position: relative;
  height: 100%;
}

.favorite-button {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
}

.movie-card-wrapper:hover .favorite-button {
  transform: translateY(-5px);
}
</style>
