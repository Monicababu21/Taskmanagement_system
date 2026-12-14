const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// POST - Create a task
router.post("/", createTask);

// GET - Get all tasks
router.get("/", getAllTasks);
// GET - Task statistics
router.get("/stats", getTaskStats);
// GET - Get a single task by ID
router.get("/:id", getTaskById);
// PATCH - Update a task
router.patch("/:id", updateTask);
// DELETE - Delete a task
router.delete("/:id", deleteTask);

module.exports = router;