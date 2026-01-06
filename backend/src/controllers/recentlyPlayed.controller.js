import { supabase } from "../config/supabase.js"

/**
 * GET /api/recently-played
 */
export const getRecentlyPlayed = async (req, res) => {
  try {
    const userId = req.user.id

    const { data, error } = await supabase
      .from("recently_played")
      .select("track:tracks(*), progress")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false })
      .limit(20)

    if (error) throw error

    res.json(data)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

/**
 * POST /api/recently-played
 */
export const saveRecentlyPlayed = async (req, res) => {
  try {
    const userId = req.user.id
    const { trackId, progress } = req.body

    if (!trackId) {
      return res.status(400).json({ error: "trackId required" })
    }

    const { error } = await supabase
      .from("recently_played")
      .upsert(
        {
          user_id: userId,
          track_id: trackId,
          progress: progress || 0
        },
        { onConflict: "user_id,track_id" }
      )

    if (error) throw error

    res.json({ success: true })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}
