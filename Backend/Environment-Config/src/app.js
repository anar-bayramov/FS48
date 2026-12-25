const express = require("express");
const app = express();

app.use(express.json());

const settingsRoutes = require("./routes/settingRoutes");

app.use("/api/settings", settingsRoutes);

module.exports = app;
