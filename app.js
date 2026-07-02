import express from "express";
import cors from "cors";
const app = express();

// middlewares
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    Credential: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/", (req, res) => {
  res.send("welcome to homepage");
});

// importing routes
import noteRoute from "./routes/note.routes.js";

app.use("/api/v1/note-app", noteRoute);

export default app;
