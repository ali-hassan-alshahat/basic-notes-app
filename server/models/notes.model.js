const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: [true, "User id is required"],
  },
  title: {
    type: String,
    required: [true, "Title is required"],
    maxLength: [40, "Title must be less than 40 characters"],
  },
  description: {
    type: String,
    required: true,
    maxLength: [200, "Description must be less than 200 characters"],
  },
  color: {
    type: String,
    default: "#ffffff",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Note", notesSchema);
