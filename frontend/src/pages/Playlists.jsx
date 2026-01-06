import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import { createPlaylist, fetchPlaylists } from "../services/playlistService"
import { Link } from "react-router-dom"

export default function Playlists() {
  const { session } = useAuth()
  const [playlists, setPlaylists] = useState([])
  const [name, setName] = useState("")

  useEffect(() => {
  if (!session?.access_token) return
  fetchPlaylists(session.access_token).then(setPlaylists)
}, [session])

  const handleCreate = async () => {
    const playlist = await createPlaylist(name, session.access_token)
    setPlaylists([...playlists, playlist])
    setName("")
  }

  return (
    <div className="p-6 pb-28 bg-black text-white">
      <h1 className="text-2xl mb-4">Your Playlists 🎶</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="p-2 bg-zinc-800 rounded"
          placeholder="New playlist"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-green-500 px-4 rounded transition hover:scale-105"
        >
          Create
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {playlists.map((p) => (
          <Link
            key={p.id}
            to={`/playlists/${p.id}`}
            className="bg-zinc-800 p-4 rounded transition hover:scale-105 hover:shadow-lg hover:shadow-green-500/10"
          >
            {p.name}
          </Link>
        ))}
      </div>
    </div>
  )
}
