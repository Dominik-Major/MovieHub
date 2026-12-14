export function getMoviePoster(poster: string): string {
  if (poster.startsWith('https://') || poster.startsWith('http://')) {
    return poster
  }

  return `${import.meta.env.BASE_URL}images/movies/${poster}`
}
