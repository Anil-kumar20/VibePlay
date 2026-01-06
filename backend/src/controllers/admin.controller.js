import { supabase } from "../config/supabase.js"

export const uploadTrack = async (req, res) => {
  try {
    const { title, artist, category, audioUrl, coverUrl } = req.body

    const { data, error } = await supabase
      .from("tracks")
      .insert([
        {
          title,
          artist,
          category,
          audio_url: audioUrl,
          cover_url: coverUrl
        }
      ])
      .select()
      .single()

    if (error) throw error

    res.json(data)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}
