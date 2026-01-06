import { supabase } from "../config/supabase.js"

export const getAllPodcasts = async () => {
  const { data, error } = await supabase.from("podcasts").select("*")
  if (error) throw error
  return data
}

export const getPodcastEpisodes = async (podcastId) => {
  const { data, error } = await supabase
    .from("podcast_episodes")
    .select("*")
    .eq("podcast_id", podcastId)

  if (error) throw error
  return data
}
