const courseServices = require("../services/course.service")


const getCourseSetting = (req, res) => {
    const setting = courseServices.getCourseSetting()
    res.status(200).json(setting)

}

module.exports = {getCourseSetting}