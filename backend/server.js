
import express from 'express'
import cookieParser from 'cookie-parser'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import authRoutes from "./routes/auth.route.js"
import movieRoutes from "./routes/movie.route.js"
import tvRoutes from "./routes/tv.route.js"
import searchRoutes from "./routes/search.route.js"

import { ENV_VARS } from './config/enVars.js'
import { connectDB } from './config/db.js'
import { protectRoutes } from './middleware/protectRoute.js'

const app = express()

const PORT = ENV_VARS.PORT

app.use(express.json())//will allow us to parse req.body
app.use(cookieParser())

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/movie", protectRoutes, movieRoutes)
app.use("/api/v1/tv", protectRoutes, tvRoutes)
app.use("/api/v1/search", protectRoutes, searchRoutes)

app.use((req, res, next) => {
    // console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`)
    next()
})

if(ENV_VARS.NODE_ENV === "production"){
    const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist')
    const indexPath = path.join(frontendDistPath, 'index.html')
    
    console.log('Frontend dist path:', frontendDistPath)
    console.log('Index.html exists:', fs.existsSync(indexPath))
    
    // Serve static files from frontend/dist
    app.use(express.static(frontendDistPath))
    
    // Handle SPA routing - serve index.html for all non-API routes
    app.get(/^(?!\/api).*/, (req, res) => {
        if (fs.existsSync(indexPath)) {
            res.sendFile(indexPath)
        } else {
            res.status(500).send('Frontend build not found')
        }
    })
} else {
    // Development mode route
    app.get('/', (req, res) => {
        res.send(`
            <h1>Development Server Running</h1>
            <p>Backend API is available at /api/v1/ endpoints</p>
            <p>Frontend should be running on a separate port (usually 5173)</p>
        `)
    })
}

// Handle API 404s - Use regex instead of wildcard
app.use(/^\/api\/.*/, (req, res) => {
    if (!res.headersSent) {
        res.status(404).json({ error: 'API endpoint not found' })
    }
})

// General 404 handler for any other routes
app.use((req, res) => {
    if (!res.headersSent) {
        res.status(404).json({ error: 'Route not found' })
    }
})

app.listen(PORT, () => {
    console.log("Server started at http://localhost:" + PORT)
    connectDB()
})