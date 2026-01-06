const API = "http://localhost:5000/api"

export async function fetchPlaylists(accessToken) {
  if (!accessToken) throw new Error("No access token")

  const res = await fetch(`${API}/playlists`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text)
  }

  return res.json()
}

export async function createPlaylist(name, accessToken) {
  if (!accessToken) throw new Error("No access token")

  const res = await fetch(`${API}/playlists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ name }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text)
  }

  return res.json()
}

export async function fetchPlaylistTracks(id, accessToken) {
  if (!accessToken) throw new Error("No access token")

  const res = await fetch(`${API}/playlists/${id}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text)
  }

  return res.json()
}
