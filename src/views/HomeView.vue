<script setup lang="ts">
import { useMovieStore } from '../stores/movies'

const movieStore = useMovieStore()
</script>

<template>
  <v-container class="py-10">
    <h1 class="text-h3 font-weight-bold mb-4">MovieHub</h1>

    <p class="mb-2">Počet filmov: {{ movieStore.movies.length }}</p>

    <p class="mb-2">Odporúčané filmy: {{ movieStore.featuredMovies.length }}</p>

    <p class="mb-6">Počet žánrov: {{ movieStore.genres.length }}</p>

    <h2 class="text-h5 mb-4">Najlepšie hodnotené filmy</h2>

    <v-list>
      <v-list-item
        v-for="movie in movieStore.topRatedMovies"
        :key="movie.id"
        :title="movie.title"
        :subtitle="`${movie.year} | ${movie.genres.join(', ')}`"
      >
        <template #append>
          <v-chip color="amber"> {{ movie.rating.toFixed(1) }} / 10 </v-chip>
        </template>
      </v-list-item>
    </v-list>
  </v-container>
</template>
