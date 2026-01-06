import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { fetchEpisodes } from "../services/podcastService"
import { usePlayer } from "../context/PlayerContext"
import Loader from "../components/Loader"

export default function PodcastDetail() {
  const { id } = useParams()
  const { playTrack } = usePlayer()
  const [episodes, setEpisodes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadEpisodes = async () => {
      setLoading(true)
      const data = await fetchEpisodes(id)
      setEpisodes(data)
      setLoading(false)
    }

    loadEpisodes()
  }, [id])

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-28">
      <h1 className="text-xl font-semibold mb-4">Episodes 🎙️</h1>

      {loading ? (
        <Loader text="Loading episodes..." />
      ) : episodes.length === 0 ? (
        <p className="text-gray-400">No episodes available</p>
      ) : (
        <div className="space-y-3">
          {episodes.map((ep) => (
            <div
              key={ep.id}
              onClick={() => playTrack(ep)}
              className="p-3 bg-zinc-800 rounded cursor-pointer transition hover:scale-105 hover:bg-zinc-700 hover:shadow-lg hover:shadow-green-500/10"
            >
              <p className="font-medium">{ep.title}</p>
              {ep.duration && (
                <p className="text-xs text-gray-400">
                  Duration: {Math.floor(ep.duration / 60)} min
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
