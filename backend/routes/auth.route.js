import express from 'express'
import { authCheck, login, logout, signup } from '../controllers/auth.controller.js'
import {protectRoutes} from '../middleware/protectRoute.js'



const router = express.Router()

router.post("/signup", signup)

router.post("/login", login)

router.post("/logout", logout)

router.get("/authCheck", protectRoutes, authCheck)

export default router