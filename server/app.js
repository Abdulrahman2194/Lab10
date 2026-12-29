const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./models/Todo");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todos", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database not connected" });
  }
  next();
});

app.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }
  next();
});

app.get("/api/todos", async (req, res) => {
  res.json(await Todo.find().sort({ createdAt: -1 }));
});

app.post("/api/todos", async (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  res.status(201).json(await Todo.create({ title }));
});

app.patch("/api/todos/:id", async (req, res) => {
  if (typeof req.body?.done !== "boolean") {
    return res.status(400).json({ error: "done must be true or false" });
  }
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Not found" });
  todo.done = req.body.done;
  res.json(await todo.save());
});

app.delete("/api/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
});

module.exports = app;
