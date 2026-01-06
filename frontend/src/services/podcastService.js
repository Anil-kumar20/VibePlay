const API_URL = "http://localhost:5000/api"

export const fetchPodcasts = async () => {
  const res = await fetch(`${API_URL}/podcasts`)
  return res.json()
}

export const fetchEpisodes = async (id) => {
  const res = await fetch(`${API_URL}/podcasts/${id}/episodes`)
  return res.json()
}
