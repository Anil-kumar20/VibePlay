const API_URL = "http://localhost:5000/api"

export const fetchTracks = async () => {
  const res = await fetch(`${API_URL}/tracks`)
  return res.json()
}

export const fetchTracksByCategory = async (category) => {
  const res = await fetch(`${API_URL}/tracks/category/${category}`)
  return res.json()
}
