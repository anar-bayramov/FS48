const express = require("express")

const router = express.Router()

const courseController = require("../controllers/course.controller")

router.get("/settings", courseController.getCourseSetting)

module.exports = router