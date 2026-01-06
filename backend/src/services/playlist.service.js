import { supabase } from "../config/supabase.js"

export async function getPlaylistsByUser(userId) {
  const { data, error } = await supabase
    .from("playlists")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}

export async function createPlaylist(userId, name) {
  const { data, error } = await supabase
    .from("playlists")
    .insert([{ name, user_id: userId }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getPlaylistById(id, userId) {
  const { data, error } = await supabase
    .from("playlists")
    .select("*, playlist_tracks(tracks(*))")
    .eq("id", id)
    .eq("user_id", userId)
    .single()

  if (error) throw error
  return data
}
