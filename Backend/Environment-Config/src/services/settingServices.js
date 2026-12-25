const config = require("../../config/config")

const getSettings = () => {
    return {
        appName: config.AppName,
        environment: config.NodeEnv,
        version: config.AppVersion,
        port: config.Port,
        maxStudents: config.MaxStudents
    }
}

module.exports = {getSettings}