import express from "express"
import {
  fetchPodcasts,
  fetchEpisodes,
} from "../controllers/podcast.controller.js"

const router = express.Router()

router.get("/", fetchPodcasts)
router.get("/:id/episodes", fetchEpisodes)

export default router
