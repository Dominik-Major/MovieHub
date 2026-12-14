import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import type { Movie } from '../types/movie'
import movieData from '../data/movies.json'

export const useMovieStore = defineStore('movies', () => {
  const movies = ref<Movie[]>(movieData)

  const featuredMovies = computed(() => movies.value.filter((movie) => movie.featured))

  const topRatedMovies = computed(() =>
    [...movies.value].sort((a, b) => b.rating - a.rating).slice(0, 8),
  )

  const genres = computed(() => [...new Set(movies.value.flatMap((movie) => movie.genres))].sort())

  const years = computed(() =>
    [...new Set(movies.value.map((movie) => movie.year))].sort((a, b) => b - a),
  )

  function getMovieById(id: number): Movie | undefined {
    return movies.value.find((movie) => movie.id === id)
  }

  return {
    movies,
    featuredMovies,
    topRatedMovies,
    genres,
    years,
    getMovieById,
  }
})
