import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useMovieStore } from './movies'

const STORAGE_KEY = 'moviehub-favorites'

function loadFavorites(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (!stored) {
      return []
    }

    const parsed: unknown = JSON.parse(stored)

    if (!Array.isArray(parsed)) {
      return []
    }

    return [
      ...new Set(
        parsed.filter((id): id is number => typeof id === 'number' && Number.isInteger(id)),
      ),
    ]
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const movieStore = useMovieStore()

  const favoriteIds = ref<number[]>(loadFavorites())

  const favoriteMovies = computed(() =>
    movieStore.movies.filter((movie) => favoriteIds.value.includes(movie.id)),
  )

  const favoritesCount = computed(() => favoriteMovies.value.length)

  function isFavorite(movieId: number): boolean {
    return favoriteIds.value.includes(movieId)
  }

  function addFavorite(movieId: number): void {
    if (!isFavorite(movieId)) {
      favoriteIds.value.push(movieId)
    }
  }

  function removeFavorite(movieId: number): void {
    favoriteIds.value = favoriteIds.value.filter((id) => id !== movieId)
  }

  function toggleFavorite(movieId: number): void {
    if (isFavorite(movieId)) {
      removeFavorite(movieId)
    } else {
      addFavorite(movieId)
    }
  }

  watch(
    favoriteIds,
    (ids) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
      } catch {}
    },
    { deep: true, flush: 'sync' },
  )

  return {
    favoriteIds,
    favoriteMovies,
    favoritesCount,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
  }
})
