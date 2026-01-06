import { supabase } from "../config/supabase.js"

export const requireAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({ error: "No token provided" })
    }

    const { data, error } = await supabase.auth.getUser(token)

    if (error || !data?.user) {
      return res.status(401).json({ error: "Invalid token" })
    }

    req.user = data.user
    next()
  } catch (err) {
    res.status(401).json({ error: "Unauthorized" })
  }
}

export const requireAdmin = async (req, res, next) => {
  const { data } = await supabase
    .from("users")
    .select("is_admin")
    .eq("id", req.user.id)
    .single()

  if (!data?.is_admin) {
    return res.status(403).json({ error: "Admin only" })
  }

  next()
}
