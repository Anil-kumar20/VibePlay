import { supabase } from "../config/supabase.js"

export const getAllTracks = async () => {
  const { data, error } = await supabase
    .from("tracks")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}

export const getTracksByCategory = async (category) => {
  const { data, error } = await supabase
    .from("tracks")
    .select("*")
    .eq("category", category)

  if (error) throw error
  return data
}
