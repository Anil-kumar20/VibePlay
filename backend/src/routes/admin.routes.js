import express from "express"
import { requireAuth, requireAdmin } from "../middlewares/auth.middleware.js"
import { uploadTrack } from "../controllers/admin.controller.js"

const router = express.Router()

router.post("/upload", requireAuth, requireAdmin, uploadTrack)

export default router
