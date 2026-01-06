import express from "express"
import { getAllTracks } from "../controllers/music.controller.js"

const router = express.Router()

router.get("/", getAllTracks)

export default router
