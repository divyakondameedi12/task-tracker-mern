const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Helper: build filter query from query params
function buildFilter(query) {
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.priority) filter.priority = query.priority;
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
    ];
  }
  return filter;
}

// Helper: build sort object
function buildSort(sortBy) {
  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    "due-asc": { dueDate: 1 },
    "due-desc": { dueDate: -1 },
    priority: { priority: -1 },
    title: { title: 1 },
  };
  return sortMap[sortBy] || { createdAt: -1 };
}

// GET /api/tasks — list with filter, sort, pagination
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 20, sortBy = "newest" } = req.query;
    const filter = buildFilter(req.query);
    const sort = buildSort(sortBy);

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Task.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: tasks,
      meta: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/tasks/stats — dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const [total, todo, inProgress, completed, high] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: "todo" }),
      Task.countDocuments({ status: "in-progress" }),
      Task.countDocuments({ status: "completed" }),
      Task.countDocuments({ priority: "high" }),
    ]);

    res.json({
      success: true,
      data: { total, todo, inProgress, completed, highPriority: high },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/tasks/:id — single task
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task });
  } catch (err) {
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tasks — create
router.post("/", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;
    const task = new Task({ title, description, status, priority, dueDate, tags });
    await task.save();
    res.status(201).json({ success: true, data: task, message: "Task created successfully" });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/tasks/:id — full update
router.put("/:id", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, priority, dueDate, tags },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task, message: "Task updated successfully" });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/tasks/:id/status — quick status toggle
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["todo", "in-progress", "completed"];
    if (!allowed.includes(status))
      return res.status(400).json({ success: false, message: "Invalid status" });

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task, message: "Status updated" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/tasks/:id — delete
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/tasks — bulk delete by status
router.delete("/", async (req, res) => {
  try {
    const { status } = req.query;
    if (!status)
      return res.status(400).json({ success: false, message: "Status query param required" });
    const result = await Task.deleteMany({ status });
    res.json({ success: true, message: `Deleted ${result.deletedCount} tasks` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
