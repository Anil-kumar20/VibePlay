import { supabase } from "../config/supabase.js"

export const getUserPlaylists = async (req, res) => {
  const { id: user_id } = req.user

  const { data, error } = await supabase
    .from("playlists")
    .select("*")
    .eq("user_id", user_id)

  if (error) return res.status(400).json({ error: error.message })
  res.json(data)
}

export const createPlaylist = async (req, res) => {
  const { name } = req.body
  const { id: user_id } = req.user

  const { data, error } = await supabase
    .from("playlists")
    .insert([{ name, user_id }])
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })
  res.json(data)
}

export const getPlaylistTracks = async (req, res) => {
  const { id } = req.params

  const { data, error } = await supabase
    .from("playlist_tracks")
    .select("tracks(*)")
    .eq("playlist_id", id)

  if (error) return res.status(400).json({ error: error.message })
  res.json(data.map(row => row.tracks))
}
