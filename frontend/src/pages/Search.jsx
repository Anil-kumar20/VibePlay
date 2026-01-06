import { useEffect, useState } from "react"
import { searchContent } from "../services/searchService"
import { useAuth } from "../context/AuthContext"

export default function Search() {
  const { user } = useAuth()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState({ tracks: [], podcasts: [] })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query || !user?.access_token) {
      setResults({ tracks: [], podcasts: [] })
      return
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true)
        const data = await searchContent(query, user.access_token)
        setResults(data)
      } catch {
        setResults({ tracks: [], podcasts: [] })
      } finally {
        setLoading(false)
      }
    }, 400) // 🔥 debounce

    return () => clearTimeout(timer)
  }, [query, user])

  return (
    <div className="p-6 bg-black text-white pb-28">
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search songs or podcasts..."
        className="w-full p-3 rounded bg-zinc-800 mb-6 outline-none"
      />

      {loading && <p className="text-gray-400">Searching...</p>}

      {!loading && query && (
        <>
          <h3 className="text-lg mb-2">Tracks</h3>
          {results.tracks.length === 0 && (
            <p className="text-gray-500 mb-4">No tracks found</p>
          )}
          {results.tracks.map(track => (
            <div key={track.id} className="p-2 bg-zinc-900 rounded mb-2">
              {track.title}
            </div>
          ))}

          <h3 className="text-lg mt-6 mb-2">Podcasts</h3>
          {results.podcasts.length === 0 && (
            <p className="text-gray-500">No podcasts found</p>
          )}
          {results.podcasts.map(podcast => (
            <div key={podcast.id} className="p-2 bg-zinc-900 rounded mb-2">
              {podcast.title}
            </div>
          ))}
        </>
      )}
    </div>
  )
}
