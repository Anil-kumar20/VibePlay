import express from "express"

import authRoutes from "./auth.routes.js"
import musicRoutes from "./music.routes.js"
import podcastRoutes from "./podcast.routes.js"
import playlistRoutes from "./playlist.routes.js"
import recentlyPlayedRoutes from "./recentlyPlayed.routes.js"

const router = express.Router()

// ✅ Attach routes to URLs
router.use("/auth", authRoutes)
router.use("/music", musicRoutes)
router.use("/podcasts", podcastRoutes)
router.use("/playlists", playlistRoutes)
router.use("/recent", recentlyPlayedRoutes)

export default router
