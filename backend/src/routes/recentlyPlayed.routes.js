import express from "express"
import { requireAuth } from "../middlewares/auth.middleware.js"
import {
  getRecentlyPlayed,
  saveRecentlyPlayed
} from "../controllers/recentlyPlayed.controller.js"

const router = express.Router()

router.get("/", requireAuth, getRecentlyPlayed)
router.post("/", requireAuth, saveRecentlyPlayed)

export default router
