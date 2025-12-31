const express = require("express")
const app = express()
const notesRoutes = require("./routes/notesRoutes")
const connectDB = require('./config/db')
const dotenv = require("dotenv")
const cors = require("cors")

dotenv.config()
app.use(express.json())
app.use(cors())

const PORT = process.env.PORT
app.use('/api/notes', notesRoutes)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("server is running on the port 3000...")
    })
})