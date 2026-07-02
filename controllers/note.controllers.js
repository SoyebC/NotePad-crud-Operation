import { Note } from "../models/note.models.js";

// create note controller
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      res.status(501).json("enter the details:empty fields");
      alert("please fill the require fields");
    }
    const newNote = new Note({ title, content });
    await newNote.save();
    res
      .status(201)
      .json(`note created successfully with id no :${newNote._id} `);
  } catch (error) {
    res.status(501).json("something went wrong while creating the notes");
    console.log(error);
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(201).json(notes);
  } catch (error) {
    res.status(501).json("something went wrong while gets the notes");
    console.log(error);
  }
};

const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true },
    );
    res.status(201).json(updatedNote);
  } catch (error) {
    res.status(501).json("something went wrong while updating the notes");
  }
};

const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    res
      .status(201)
      .json(`note deleted successfully with id no : ${deletedNote._id}`);
  } catch (error) {
    res.status(501).json("something went wrong while deleting the notes");
    console.log(error);
  }
};

export { createNote, getNotes, updateNote, deleteNote };
