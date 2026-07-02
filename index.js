import app from "./app.js";
import { connectDB } from "./db/connectdb.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 4001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`yor server is on http://localhost:${PORT}`);
    });
  })
  .catch(() => {
    console.log("connection error failed to connect with db");
  });
