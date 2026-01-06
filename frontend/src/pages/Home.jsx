import { useEffect, useState } from "react"
import { supabase } from "../services/supabase"
import MusicCard from "../components/MusicCard"
import {
  fetchTracks,
  fetchTracksByCategory,
} from "../services/musicService"

const categories = ["All", "Pop", "Rock", "Chill"]

export default function Home() {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState("All")

  useEffect(() => {
    loadAllTracks()
  }, [])

  const loadAllTracks = async () => {
    setLoading(true)
    const data = await fetchTracks()
    setTracks(data)
    setActiveCategory("All")
    setLoading(false)
  }

  const handleCategoryClick = async (category) => {
    setLoading(true)
    setActiveCategory(category)

    if (category === "All") {
      await loadAllTracks()
    } else {
      const data = await fetchTracksByCategory(category)
      setTracks(data)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-28">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Browse Music 🎵</h1>
        <button
       className="bg-red-500 px-4 py-2 rounded transition hover:scale-105"
       onClick={() => supabase.auth.signOut()}
        >

          Logout
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-4 py-1 rounded-full text-sm transition hover:scale-105 ${
           activeCategory === cat
           ? "bg-green-500 text-black"
           : "bg-zinc-700 text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Music Grid */}
      {loading ? (
        <p className="text-gray-400">Loading tracks...</p>
      ) : tracks.length === 0 ? (
        <p className="text-gray-400">No tracks found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tracks.map((track) => (
            <MusicCard key={track.id} track={track} />
          ))}
        </div>
      )}
    </div>
  )
}
