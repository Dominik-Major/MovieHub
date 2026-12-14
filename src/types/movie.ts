export interface Movie {
  id: number
  title: string
  originalTitle: string
  year: number
  genres: string[]
  duration: number
  rating: number
  director: string
  cast: string[]
  country: string
  description: string
  poster: string
  featured: boolean
}

export type MovieSort = 'rating' | 'year' | 'title'
