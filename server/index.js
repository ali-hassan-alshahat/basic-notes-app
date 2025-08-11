const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
require("dotenv").config();
const notesRouter = require("./routers/notes.route.js");
const usersRouter = require("./routers/users.route.js");
const mongoose = require("mongoose");
const uri = process.env.MONGO_URI;

mongoose
  .connect(uri)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.error(err));

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/notes", notesRouter);
app.use("/api/users", usersRouter);

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.statusCode,
    message: err.message,
    data: null,
  });
});

app.all("*", (req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: "This resource is not found",
  });
});

app.listen(4000, () => {
  console.log("Example app listening on port 4000!");
});
