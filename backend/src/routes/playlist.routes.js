import express from "express"
import { requireAuth } from "../middlewares/auth.middleware.js"
import {
  createPlaylist,
  getUserPlaylists,
  getPlaylistTracks
} from "../controllers/playlist.controller.js"

const router = express.Router()

router.get("/", requireAuth, getUserPlaylists)
router.post("/", requireAuth, createPlaylist)
router.get("/:id", requireAuth, getPlaylistTracks)

export default router
