<script setup lang="ts">
import type { Movie } from '../types/movie'
import { getMoviePoster } from '../utils/movieImage'

defineProps<{
  movie: Movie
}>()
</script>

<template>
  <section class="movie-hero">
    <div class="hero-content">
      <div class="hero-label">
        <v-icon icon="mdi-star-four-points" size="18" />
        Filmový tip
      </div>

      <h1 class="hero-title">
        {{ movie.title }}
      </h1>

      <div class="hero-meta">
        <span>{{ movie.year }}</span>
        <span>•</span>
        <span>{{ movie.duration }} min</span>
        <span>•</span>
        <span>{{ movie.genres.join(', ') }}</span>
      </div>

      <div class="hero-rating">
        <v-icon icon="mdi-star" color="primary" size="28" />

        <strong>{{ movie.rating.toFixed(1) }}</strong>

        <span class="rating-total">/ 10</span>
      </div>

      <p class="hero-description">
        {{ movie.description }}
      </p>

      <div class="hero-actions">
        <v-btn
          :to="{
            name: 'movie-detail',
            params: { id: movie.id },
          }"
          color="primary"
          size="large"
          prepend-icon="mdi-information-outline"
        >
          Detail filmu
        </v-btn>

        <v-btn to="/movies" variant="outlined" size="large" prepend-icon="mdi-movie-outline">
          Všetky filmy
        </v-btn>
      </div>
    </div>

    <div class="hero-image">
      <v-img
        :src="getMoviePoster(movie.poster)"
        :alt="movie.title"
        :aspect-ratio="2 / 3"
        cover
        class="hero-poster"
      >
        <template #error>
          <div class="hero-placeholder">
            <v-icon icon="mdi-movie-open-outline" size="100" color="primary" />

            <span>{{ movie.title }}</span>
          </div>
        </template>
      </v-img>
    </div>
  </section>
</template>

<style scoped>
.movie-hero {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  align-items: center;
  gap: 48px;
  padding: 48px;
  min-height: 440px;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(120deg, #191c24 20%, #232938 100%);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.hero-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgb(var(--v-theme-primary));
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.hero-title {
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 18px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: rgb(var(--v-theme-secondary));
  font-size: 0.95rem;
}

.hero-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 20px 0;
  font-size: 1.6rem;
}

.rating-total {
  font-size: 1rem;
  color: rgb(var(--v-theme-secondary));
}

.hero-description {
  max-width: 650px;
  line-height: 1.8;
  color: #d1d5db;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-image {
  display: flex;
  justify-content: center;
}

.hero-poster {
  width: 100%;
  max-width: 280px;
  border-radius: 12px;
  background: #232733;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.45);
}

.hero-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  text-align: center;
}

@media (max-width: 960px) {
  .movie-hero {
    padding: 32px;
    gap: 24px;
  }
}

@media (max-width: 600px) {
  .movie-hero {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .hero-image {
    grid-row: 1;
  }

  .hero-poster {
    max-width: 200px;
  }

  .hero-actions {
    flex-direction: column;
  }
}
</style>
