const settingService = require("../services/settingServices")

const getSettings = (req, res) => {
    const settings = settingService.getSettings()

    res.status(200).json(settings)
}

module.exports = {getSettings}