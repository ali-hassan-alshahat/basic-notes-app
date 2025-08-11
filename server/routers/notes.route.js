const express = require("express");
const router = express.Router();
const notesController = require("../controllers/notes.controller");
const requireAuth = require("../middlewares/requireAuth");

router.use(requireAuth);
router
  .route("/")
  .get(notesController.getNotes)
  .post(notesController.createNote);
router
  .route("/:id")
  .get(notesController.getNote)
  .put(notesController.updateNote)
  .delete(notesController.deleteNote);

module.exports = router;
