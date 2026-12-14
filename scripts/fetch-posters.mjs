import { readFile, writeFile } from 'node:fs/promises'

const API_KEY = process.env.TMDB_API_KEY

const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

const moviesPath = new URL('../src/data/movies.json', import.meta.url)

if (!API_KEY) {
  console.error('Chýba TMDB_API_KEY v súbore .env.local')
  process.exit(1)
}

async function findPoster(movie) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    query: movie.originalTitle || movie.title,
    year: String(movie.year),
    language: 'en-US',
    include_adult: 'false',
  })

  const response = await fetch(`${API_URL}/search/movie?${params}`)

  if (!response.ok) {
    throw new Error(`TMDB HTTP error: ${response.status}`)
  }

  const data = await response.json()

  const result = data.results.find(
    (item) => item.poster_path && item.release_date?.startsWith(String(movie.year)),
  )

  if (!result) {
    return null
  }

  return `${IMAGE_URL}${result.poster_path}`
}

async function main() {
  const movies = JSON.parse(await readFile(moviesPath, 'utf8'))

  let successful = 0
  let failed = 0

  console.log(`Vyhľadávam plagáty pre ${movies.length} filmov...\n`)

  for (const movie of movies) {
    try {
      const poster = await findPoster(movie)

      if (poster) {
        movie.poster = poster
        successful++

        console.log(`✓ ${movie.title}`)
        console.log(`  ${poster}`)
      } else {
        failed++
        console.log(`✗ ${movie.title} – plagát nenájdený`)
      }
    } catch (error) {
      failed++

      console.error(`✗ ${movie.title} – ${error.message}`)
    }

    await new Promise((resolve) => setTimeout(resolve, 300))
  }

  if (successful > 0) {
    await writeFile(moviesPath, JSON.stringify(movies, null, 2) + '\n', 'utf8')
  }

  console.log('\n------------------------------')
  console.log(`Úspešné: ${successful}`)
  console.log(`Neúspešné: ${failed}`)
  console.log(`Celkový počet filmov: ${movies.length}`)
  console.log('------------------------------')

  if (failed > 0) {
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
