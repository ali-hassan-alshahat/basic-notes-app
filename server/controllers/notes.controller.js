const Note = require("../models/notes.model");
const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");

const getNotes = asyncWrapper(async (req, res) => {
  const userId = req.userId;
  const notes = await Note.find({ userId }, { __v: false });
  res.status(200).json({
    status: "success",
    data: { note: notes },
  });
});

const getNote = asyncWrapper(async (req, res, next) => {
  const note = await Note.findById(req.params.id);
  if (!note) {
    const error = appError.create("Note not found", 404);
    return next(error);
  }
  res.status(200).json({
    status: "success",
    data: { note: note },
  });
});

const createNote = asyncWrapper(async (req, res, next) => {
  const userId = req.userId;
  const note = await Note.create({
    ...req.body,
    userId,
  });
  await note.save();
  res.status(201).json({
    status: "success",
    data: { note: note },
  });
});

const updateNote = asyncWrapper(async (req, res) => {
  const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  return res.status(200).json({
    status: "success",
    data: { note: updatedNote },
  });
});

const deleteNote = asyncWrapper(async (req, res) => {
  await Note.deleteOne({ _id: req.params.id });
  return res.status(200).json({
    status: "success",
    data: null,
  });
});

module.exports = {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
};
