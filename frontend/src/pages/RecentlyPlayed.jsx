import { useEffect, useState } from "react"
import { fetchRecentlyPlayed } from "../services/recentlyPlayedService"
import { useAuth } from "../context/AuthContext"
import { usePlayer } from "../context/PlayerContext"

export default function RecentlyPlayed() {
  const { user } = useAuth()
  const { playTrack } = usePlayer()

  const [items, setItems] = useState([])
  const [error, setError] = useState("")

  useEffect(() => {
    if (!user?.access_token) return

    const loadRecentlyPlayed = async () => {
      try {
        const data = await fetchRecentlyPlayed(user.access_token)
        setItems(Array.isArray(data) ? data : [])
        setError("")
      } catch (err) {
        setError("Session expired. Please login again.")
        setItems([])
      }
    }

    loadRecentlyPlayed()
  }, [user])

  return (
    <div className="p-6 bg-black text-white pb-28">
      <h2 className="text-xl mb-4">Recently Played</h2>

      {error && <p className="text-red-400 mb-3">{error}</p>}

      {items.length === 0 ? (
        <p className="text-gray-400">No recently played tracks</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.track.id}
              onClick={() =>
                playTrack(item.track, item.progress || 0)
              }
              className="bg-zinc-800 p-3 rounded cursor-pointer
                         hover:bg-zinc-700 hover:shadow-lg
                         hover:shadow-green-500/10 transition"
            >
              <p className="font-semibold">{item.track.title}</p>
              <p className="text-sm text-gray-400">
                Resume at {Math.floor(item.progress || 0)}s
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
