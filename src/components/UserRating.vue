<script setup lang="ts">
import { computed } from 'vue'
import { useRatingsStore } from '../stores/ratings'

const props = defineProps<{
  movieId: number
}>()

const ratingsStore = useRatingsStore()

const rating = computed({
  get: () => ratingsStore.getRating(props.movieId),
  set: (value: number) => {
    ratingsStore.setRating(props.movieId, value)
  },
})

function removeRating(): void {
  ratingsStore.removeRating(props.movieId)
}
</script>

<template>
  <div class="user-rating">
    <h3 class="rating-title">Moje hodnotenie</h3>

    <p class="rating-description">Ako sa ti páčil tento film?</p>

    <v-rating
      v-model="rating"
      :length="10"
      color="primary"
      active-color="primary"
      empty-icon="mdi-star-outline"
      full-icon="mdi-star"
      density="compact"
      size="small"
      hover
      class="rating-stars"
    />

    <div class="rating-value">
      <strong>{{ rating || '–' }}</strong>
      <span>/ 10</span>
    </div>

    <div class="rating-footer">
      <span class="rating-status">
        {{ rating ? 'Tvoje hodnotenie je uložené.' : 'Film zatiaľ nie je ohodnotený.' }}
      </span>

      <v-btn
        v-if="rating > 0"
        variant="text"
        color="red-lighten-1"
        prepend-icon="mdi-delete-outline"
        size="small"
        @click="removeRating"
      >
        Odstrániť
      </v-btn>
    </div>
  </div>
</template>

<style scoped>
.user-rating {
  padding: 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
}

.rating-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.rating-description {
  color: rgb(var(--v-theme-secondary));
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.rating-stars {
  display: flex;
  flex-wrap: wrap;
  max-width: 100%;
}

.rating-value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 12px 0 16px;
}

.rating-value strong {
  font-size: 2rem;
  color: rgb(var(--v-theme-primary));
  font-weight: 700;
}

.rating-value span {
  color: rgb(var(--v-theme-secondary));
}

.rating-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.rating-status {
  color: rgb(var(--v-theme-secondary));
  font-size: 0.85rem;
}

@media (max-width: 600px) {
  .user-rating {
    padding: 16px;
  }
}
</style>
