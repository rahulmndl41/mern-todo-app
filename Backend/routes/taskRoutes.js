import express from "express";
import Todo from "../models/Todo.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// Get all tasks
router.get("/", async(req, res) => {
    try {
        const todos = await Todo.find({ userId: req.userId })
            .sort({ createdAt: -1 });

        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add a task
router.post("/", async(req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const todo = await Todo.create({
            title: title.trim(),
            description: description || "",
            dueDate: dueDate || null,
            isCompleted: false,
            userId: req.userId
        });

        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update a task
router.put("/:id", async(req, res) => {
    try {
        const { title, description, dueDate, isCompleted } = req.body;

        const todo = await Todo.findOneAndUpdate({
            _id: req.params.id,
            userId: req.userId
        }, { title, description, dueDate: dueDate || null, isCompleted }, { new: true, runValidators: true });

        if (!todo) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a task
router.delete("/:id", async(req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!todo) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;