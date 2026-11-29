import app from "./app";
import config from "./config";
import { initDB } from "./config/db";

const startServer = () => {
  try {
    initDB()
    app.listen(config.PORT, () => {
      console.log(`Server is running on port : ${config.PORT}`);
    });
  } catch (error) {
    console.log("Failed To connect server ... Error : ", error);
  }
};

startServer();
