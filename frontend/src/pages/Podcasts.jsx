import { useEffect, useState } from "react"
import { fetchPodcasts } from "../services/podcastService"
import PodcastCard from "../components/PodcastCard"

export default function Podcasts() {
  const [podcasts, setPodcasts] = useState([])

  useEffect(() => {
    fetchPodcasts().then(setPodcasts)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-28">
      <h1 className="text-2xl text-white mb-4">Podcasts 🎙️</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {podcasts.map(p => (
          <PodcastCard key={p.id} podcast={p} />
        ))}
      </div>
    </div>
  )
}
