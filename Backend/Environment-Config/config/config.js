require("dotenv").config();

module.exports = {
  Port: Number(process.env.PORT) || 4000,
  AppName: process.env.APP_NAME || "Student API",
  NodeEnv: process.env.NODE_ENV || "development",
  AppVersion: process.env.APP_VERSION || "1.0.0",
  MaxStudents: Number(process.env.MAX_STUDENTS) || 30,
};
