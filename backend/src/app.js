import express from "express"
import cors from "cors"
import routes from "./routes/index.js"

import authRoutes from "./routes/auth.routes.js"
import musicRoutes from "./routes/music.routes.js"
import podcastRoutes from "./routes/podcast.routes.js"
import playlistRoutes from "./routes/playlist.routes.js"
import recentlyPlayedRoutes from "./routes/recentlyPlayed.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import searchRoutes from "./routes/search.routes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" })
})

app.use("/api/auth", authRoutes)
app.use("/api/tracks", musicRoutes)
app.use("/api/podcasts", podcastRoutes)
app.use("/api/playlists", playlistRoutes)
app.use("/api/recently-played", recentlyPlayedRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/search", searchRoutes)
app.use("/api", routes)

export default app
