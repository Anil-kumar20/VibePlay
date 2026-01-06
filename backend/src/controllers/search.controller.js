import { supabase } from "../config/supabase.js"

export const searchContent = async (req, res) => {
  const { q } = req.query

  if (!q || q.trim() === "") {
    return res.json({ tracks: [], podcasts: [] })
  }

  try {
    const [tracksRes, podcastsRes] = await Promise.all([
      supabase
        .from("tracks")
        .select("*")
        .ilike("title", `%${q}%`)
        .limit(10),

      supabase
        .from("podcasts")
        .select("*")
        .ilike("title", `%${q}%`)
        .limit(10)
    ])

    res.json({
      tracks: tracksRes.data || [],
      podcasts: podcastsRes.data || []
    })
  } catch (err) {
    res.status(500).json({ error: "Search failed" })
  }
}
