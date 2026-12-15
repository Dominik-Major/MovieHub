<script setup lang="ts">
import { useRatingsStore } from '../stores/ratings'
import { getMoviePoster } from '../utils/movieImage'
import UserRating from '../components/UserRating.vue'

const ratingsStore = useRatingsStore()
</script>

<template>
  <section class="page-container">
    <h1 class="page-title">Moje hodnotenia</h1>

    <p class="page-description">
      Prehľad filmov, ktoré si ohodnotil. Svoje hodnotenia môžeš kedykoľvek upraviť.
    </p>

    <template v-if="ratingsStore.ratingsCount > 0">
      <div class="ratings-summary">
        <div class="summary-card">
          <v-icon icon="mdi-movie-open-outline" color="primary" size="32" />

          <div>
            <span>Ohodnotené filmy</span>
            <strong>{{ ratingsStore.ratingsCount }}</strong>
          </div>
        </div>

        <div class="summary-card">
          <v-icon icon="mdi-star" color="primary" size="32" />

          <div>
            <span>Priemerné hodnotenie</span>
            <strong> {{ ratingsStore.averageRating.toFixed(1) }} / 10 </strong>
          </div>
        </div>
      </div>

      <div class="ratings-list">
        <article v-for="movie in ratingsStore.ratedMovies" :key="movie.id" class="rated-movie">
          <RouterLink :to="`/movies/${movie.id}`">
            <v-img
              :src="getMoviePoster(movie.poster)"
              :alt="movie.title"
              :aspect-ratio="2 / 3"
              cover
              class="rated-poster"
            >
              <template #error>
                <div class="poster-placeholder">
                  <v-icon icon="mdi-movie-outline" size="48" color="secondary" />
                </div>
              </template>
            </v-img>
          </RouterLink>

          <div class="rated-info">
            <RouterLink :to="`/movies/${movie.id}`" class="movie-title">
              {{ movie.title }}
            </RouterLink>

            <p class="movie-meta">{{ movie.year }} · {{ movie.duration }} min</p>

            <p class="movie-meta">
              {{ movie.genres.join(' / ') }}
            </p>

            <div class="catalog-rating">
              <v-icon icon="mdi-star" color="primary" />

              <span>
                Hodnotenie filmu:
                <strong>{{ movie.rating.toFixed(1) }}</strong>
                / 10
              </span>
            </div>

            <v-btn
              :to="`/movies/${movie.id}`"
              variant="outlined"
              prepend-icon="mdi-information-outline"
              size="small"
            >
              Detail filmu
            </v-btn>
          </div>

          <UserRating :movie-id="movie.id" />
        </article>
      </div>
    </template>

    <div v-else class="empty-ratings">
      <v-icon icon="mdi-star-outline" color="primary" size="64" />

      <h2>Zatiaľ nemáš žiadne hodnotenia</h2>

      <p>Vyber si film z katalógu a ohodnoť ho pomocou hviezdičiek v jeho detaile.</p>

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
.ratings-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin: 32px 0;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
}

.summary-card div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.summary-card span {
  color: rgb(var(--v-theme-secondary));
  font-size: 0.9rem;
}

.summary-card strong {
  font-size: 1.8rem;
  color: rgb(var(--v-theme-primary));
}

.ratings-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rated-movie {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr) minmax(0, 420px);
  align-items: center;
  gap: 24px;
  padding: 24px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
}

.rated-poster {
  border-radius: 8px;
  background: #232733;
}

.poster-placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.movie-title {
  color: inherit;
  font-size: 1.3rem;
  font-weight: 700;
  text-decoration: none;
}

.movie-title:hover {
  color: rgb(var(--v-theme-primary));
}

.movie-meta {
  color: rgb(var(--v-theme-secondary));
  font-size: 0.9rem;
  margin-top: 8px;
}

.catalog-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 16px 0;
  font-size: 0.9rem;
}

.empty-ratings {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 64px 24px;
  margin-top: 32px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  text-align: center;
}

.empty-ratings h2 {
  font-size: 1.5rem;
  font-weight: 700;
}

.empty-ratings p {
  max-width: 480px;
  color: rgb(var(--v-theme-secondary));
  line-height: 1.7;
}

@media (max-width: 1100px) {
  .rated-movie {
    grid-template-columns: 120px minmax(0, 1fr);
  }

  .rated-movie > :last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .ratings-summary {
    grid-template-columns: 1fr;
  }

  .rated-movie {
    grid-template-columns: 90px minmax(0, 1fr);
    gap: 16px;
    padding: 16px;
  }

  .movie-title {
    font-size: 1.1rem;
  }
}
</style>
