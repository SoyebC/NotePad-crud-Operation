import express, { Router } from "express";
import {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} from "../controllers/note.controllers.js";

const router = Router();

router.post("/create-note", createNote);
router.get("/get-notes", getNotes);
router.put("/update-note/:id", updateNote);
router.delete("/delete-note/:id", deleteNote);
export default router;
