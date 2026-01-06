import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { fetchPlaylistTracks } from "../services/playlistService"
import { useAuth } from "../context/AuthContext"
import { usePlayer } from "../context/PlayerContext"

export default function PlaylistDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { playTrack } = usePlayer()
  const [items, setItems] = useState([])

  useEffect(() => {
    fetchPlaylistTracks(id, user.access_token).then(setItems)
  }, [id, user])

  return (
    <div className="p-6 pb-28 bg-black text-white">
      <h1 className="text-xl mb-4">Playlist Tracks</h1>

      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => playTrack(item.tracks)}
          className="p-3 mb-2 bg-zinc-800 rounded cursor-pointer transition hover:scale-105"
        >
          {item.tracks.title}
        </div>
      ))}
    </div>
  )
}
