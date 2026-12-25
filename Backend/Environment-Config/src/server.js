const app = require("./app");
const config = require("../config/config");

if (config.NodeEnv === "development") {
  console.log("Development mode activated");
}

app.listen(config.Port, () => {
  console.log(`Server ${config.Port} portunda işləyir`);
});
