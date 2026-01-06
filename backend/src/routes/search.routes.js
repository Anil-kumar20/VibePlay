import express from "express"
import { requireAuth } from "../middlewares/auth.middleware.js"
import { searchContent } from "../controllers/search.controller.js"

const router = express.Router()

router.get("/", requireAuth, searchContent)

export default router
