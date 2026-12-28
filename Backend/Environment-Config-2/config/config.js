require("dotenv").config()

const config = {
  port: Number(process.env.PORT) || 5000,
  appName: process.env.APP_NAME || "Course Management API",
  enviroment: process.env.NODE_ENV || "development",
  appVersion: process.env.APP_VERSION,
  maxCourses: Number(process.env.MAX_COURSES) || 50,
};

module.exports = config;