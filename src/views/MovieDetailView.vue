<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMovieStore } from '../stores/movies'

const route = useRoute()
const movieStore = useMovieStore()

const movie = computed(() => movieStore.getMovieById(Number(route.params.id)))
</script>

<template>
  <section class="page-container">
    <div v-if="movie">
      <h1 class="page-title">{{ movie.title }}</h1>

      <p class="page-description">{{ movie.originalTitle }} ({{ movie.year }})</p>

      <p>{{ movie.description }}</p>
    </div>

    <div v-else>
      <h1 class="page-title">Film sa nenašiel</h1>

      <p class="page-description">Požadovaný film neexistuje.</p>

      <v-btn to="/movies" color="primary"> Späť na filmy </v-btn>
    </div>
  </section>
</template>
