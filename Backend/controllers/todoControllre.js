import Todo from "../models/Todo.js";

// Get all todos
export const getTodos = async(req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });

        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Add new todo
export const createTodo = async(req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Todo title is required"
            });
        }

        const newTodo = await Todo.create({
            title: title.trim()
        });

        res.status(201).json(newTodo);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update todo
export const updateTodo = async(req, res) => {
    try {
        const { title, completed } = req.body;
        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Valid title is required"
                });
            }

            updates.title = title.trim();
        }

        if (completed !== undefined) {
            if (typeof completed !== "boolean") {
                return res.status(400).json({
                    message: "Completed must be true or false"
                });
            }

            updates.completed = completed;
        }

        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            updates, {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json(updatedTodo);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete todo
export const deleteTodo = async(req, res) => {
    try {
        const deletedTodo = await Todo.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Todo deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};