const config = require("../../config/config")

const getCourseSetting = () => {
    return {
      appName: config.appName,
      environment: config.environment,
      version: config.version,
      port: config.port,
      maxCourses: config.maxCourses,
    };
}

module.exports ={ getCourseSetting}