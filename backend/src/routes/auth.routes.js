import express from "express"

const router = express.Router()

// Placeholder auth route (Supabase handles auth)
router.get("/me", (req, res) => {
  res.json({ message: "Auth route working" })
})

export default router
