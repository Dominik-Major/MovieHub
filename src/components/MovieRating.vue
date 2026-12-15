<script setup lang="ts">
defineProps<{
  rating: number
}>()
</script>

<template>
  <div class="movie-rating">
    <v-icon icon="mdi-star" color="primary" size="32" />

    <strong>{{ rating.toFixed(1) }}</strong>

    <span class="rating-total">/ 10</span>
  </div>
</template>

<style scoped>
.movie-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.8rem;
}

.rating-total {
  font-size: 1rem;
  color: rgb(var(--v-theme-secondary));
}
</style>
