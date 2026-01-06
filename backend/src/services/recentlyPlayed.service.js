export const fetchRecentlyPlayed = async (token) => {
  const res = await fetch("http://localhost:5000/api/recently-played", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!res.ok) throw new Error("Failed to fetch recently played")
  return res.json()
}

export const saveRecentlyPlayed = async (trackId, position, token) => {
  await fetch("http://localhost:5000/api/recently-played", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      track_id: trackId,
      position,
    }),
  })
}
