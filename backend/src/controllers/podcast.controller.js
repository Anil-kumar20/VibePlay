import {
  getAllPodcasts,
  getPodcastEpisodes,
} from "../services/podcast.service.js"

export const fetchPodcasts = async (req, res) => {
  try {
    const podcasts = await getAllPodcasts()
    res.json(podcasts)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const fetchEpisodes = async (req, res) => {
  try {
    const episodes = await getPodcastEpisodes(req.params.id)
    res.json(episodes)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
