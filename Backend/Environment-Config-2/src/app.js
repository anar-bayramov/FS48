const express = require("express")

const app = express()

const courseRoutes = require("./routes/course.route")

app.use(express.json())

app.use("/api/courses", courseRoutes)

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running"
    })
})

module.exports = app