const app = require("./app")


const config = require("../config/config")

app.listen(config.port, () => {
    console.log(`Server ${config.port} portunda isleyir`);
    
    if (config.enviroment === "development") {
        console.log(`Max course : ${config.maxCourses}`);
        
    }
})