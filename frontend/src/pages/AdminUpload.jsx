import { useState } from "react"
import { useAuth } from "../context/AuthContext"

export default function AdminUpload() {
  const { user } = useAuth()

  const [title, setTitle] = useState("")
  const [artist, setArtist] = useState("")
  const [category, setCategory] = useState("")
  const [audioUrl, setAudioUrl] = useState("")
  const [coverUrl, setCoverUrl] = useState("")
  const [msg, setMsg] = useState("")

  const handleUpload = async () => {
    const res = await fetch("http://localhost:5000/api/admin/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.access_token}`
      },
      body: JSON.stringify({
        title,
        artist,
        category,
        audioUrl,
        coverUrl
      })
    })

    const data = await res.json()
    if (res.ok) setMsg("Track uploaded successfully 🎉")
    else setMsg(data.error)
  }

  return (
    <div className="p-6 bg-black text-white">
      <h1 className="text-2xl mb-4">Admin Upload</h1>

      <input className="input" placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input className="input" placeholder="Artist" onChange={e => setArtist(e.target.value)} />
      <input className="input" placeholder="Category" onChange={e => setCategory(e.target.value)} />
      <input className="input" placeholder="Audio URL" onChange={e => setAudioUrl(e.target.value)} />
      <input className="input" placeholder="Cover URL" onChange={e => setCoverUrl(e.target.value)} />

      <button
        onClick={handleUpload}
        className="mt-4 bg-green-500 px-4 py-2 rounded hover:scale-105 transition"
      >
        Upload
      </button>

      {msg && <p className="mt-3">{msg}</p>}
    </div>
  )
}
