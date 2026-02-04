import express from "express"
import path from "path"
import { fileURLToPath } from "url"

import router from "./routes/index.js"

const app = express()
const PORT = 3000

// __dirname ES Module
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// view engine
app.set("view engine", "hbs")
app.set("views", path.join(__dirname, "views"))

// static files
app.use(express.static(path.join(__dirname, "public")))

// routing
app.use(router)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
