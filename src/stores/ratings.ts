import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useMovieStore } from './movies'

const STORAGE_KEY = 'moviehub-ratings'

type Ratings = Record<number, number>

function isValidRating(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 10
}

function loadRatings(): Ratings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (!stored) {
      return {}
    }

    const parsed: unknown = JSON.parse(stored)

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {}
    }

    const result: Ratings = {}

    for (const [id, rating] of Object.entries(parsed)) {
      const movieId = Number(id)

      if (Number.isInteger(movieId) && isValidRating(rating)) {
        result[movieId] = rating
      }
    }

    return result
  } catch {
    return {}
  }
}

export const useRatingsStore = defineStore('ratings', () => {
  const movieStore = useMovieStore()

  const ratings = ref<Ratings>(loadRatings())

  const ratedMovies = computed(() =>
    movieStore.movies
      .filter((movie) => isValidRating(ratings.value[movie.id]))
      .sort((a, b) => (ratings.value[b.id] ?? 0) - (ratings.value[a.id] ?? 0)),
  )

  const ratingsCount = computed(() => ratedMovies.value.length)

  const averageRating = computed(() => {
    if (ratingsCount.value === 0) {
      return 0
    }

    const total = ratedMovies.value.reduce((sum, movie) => sum + (ratings.value[movie.id] ?? 0), 0)

    return total / ratingsCount.value
  })

  function getRating(movieId: number): number {
    return ratings.value[movieId] ?? 0
  }

  function setRating(movieId: number, rating: number): void {
    if (isValidRating(rating) && movieStore.getMovieById(movieId)) {
      ratings.value[movieId] = rating
    }
  }

  function removeRating(movieId: number): void {
    delete ratings.value[movieId]
  }

  watch(
    ratings,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {}
    },
    { deep: true, flush: 'sync' },
  )

  return {
    ratings,
    ratedMovies,
    ratingsCount,
    averageRating,
    getRating,
    setRating,
    removeRating,
  }
})
