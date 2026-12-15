<script setup lang="ts">
import type { Movie } from '../types/movie'
import { getMoviePoster } from '../utils/movieImage'
import MovieRating from './MovieRating.vue'
import FavoriteButton from './FavoriteButton.vue'
import UserRating from './UserRating.vue'

defineProps<{
  movie: Movie
}>()
</script>

<template>
  <div class="movie-details">
    <div class="poster-container">
      <v-img
        :src="getMoviePoster(movie.poster)"
        :alt="movie.title"
        :aspect-ratio="2 / 3"
        cover
        class="detail-poster"
      >
        <template #error>
          <div class="poster-placeholder">
            <v-icon icon="mdi-movie-outline" size="80" color="secondary" />

            <span>{{ movie.title }}</span>
          </div>
        </template>
      </v-img>
      <FavoriteButton :movie-id="movie.id" class="mt-4" />
    </div>

    <div class="detail-content">
      <h1 class="detail-title">
        {{ movie.title }}
      </h1>

      <p class="original-title">{{ movie.originalTitle }} ({{ movie.year }})</p>

      <MovieRating :rating="movie.rating" class="my-5" />

      <div class="movie-meta">
        <span>
          <v-icon icon="mdi-calendar" size="20" />
          {{ movie.year }}
        </span>

        <span>
          <v-icon icon="mdi-clock-outline" size="20" />
          {{ movie.duration }} min
        </span>

        <span>
          <v-icon icon="mdi-earth" size="20" />
          {{ movie.country }}
        </span>
      </div>

      <div class="genre-list">
        <v-chip v-for="genre in movie.genres" :key="genre" color="primary" variant="tonal">
          {{ genre }}
        </v-chip>
      </div>

      <v-divider class="my-6" />

      <h2 class="section-heading">O filme</h2>

      <p class="movie-description">
        {{ movie.description }}
      </p>

      <v-divider class="my-6" />

      <div class="director">
        <h2 class="section-heading">Réžia</h2>

        <p>{{ movie.director }}</p>
      </div>

      <h2 class="section-heading mt-6">Herecké obsadenie</h2>

      <div class="cast-list">
        <div v-for="actor in movie.cast" :key="actor" class="cast-item">
          <v-avatar color="primary" variant="tonal" size="42">
            <v-icon icon="mdi-account" />
          </v-avatar>

          <span>{{ actor }}</span>
        </div>
      </div>
      <v-divider class="my-6" />

      <UserRating :movie-id="movie.id" />
    </div>
  </div>
</template>

<style scoped>
.movie-details {
  display: grid;
  grid-template-columns: minmax(0, 320px) minmax(0, 1fr);
  align-items: start;
  gap: 48px;
  padding: 32px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}

.detail-poster {
  width: 100%;
  border-radius: 12px;
  background: #232733;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

.poster-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 20px;
  text-align: center;
}

.detail-title {
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 10px;
}

.original-title {
  color: rgb(var(--v-theme-secondary));
  font-size: 1rem;
}

.movie-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  color: rgb(var(--v-theme-secondary));
}

.movie-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.genre-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.section-heading {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.movie-description {
  line-height: 1.8;
  color: #d1d5db;
}

.cast-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.cast-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
}

@media (max-width: 960px) {
  .movie-details {
    grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
    gap: 24px;
    padding: 24px;
  }
}

@media (max-width: 600px) {
  .movie-details {
    grid-template-columns: 1fr;
    padding: 20px;
  }

  .poster-container {
    width: 100%;
    max-width: 240px;
    margin: 0 auto;
  }

  .movie-meta {
    gap: 12px;
  }

  .cast-item {
    width: 100%;
  }
}
</style>
