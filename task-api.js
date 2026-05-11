// const { body, param, validationResult } = require('express-validator');
import express from 'express';
import { body, param, validationResult } from 'express-validator';

const app = express()
const port = 4000;

app.use(express.json());

let tasks = [];
let nextId = 1;

// Create
app.post('/tasks', 
    body("title").isString().notEmpty().withMessage("Title required"),
    body("completed").optional().isBoolean(),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        const task = { id: nextId++, title: req.body.title, completed: req.body.completed || false };
        tasks.push(task);
        res.status(201).json(task);
    }
);

app.put('/tasks/:id',
    param('id').isInt().toInt(),
    body('title').optional().isString(),
    body('completed').optional().isBoolean(),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json( {errors: errors.array() });
        const id = req.params.id;
        const task = tasks.find(t => t.id === id);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        if (req.body.title !== undefined) task.title = req.body.title;
        if (req.body.completed !== undefined) task.completed = req.body.completed;
        res.json(task);
    }

)

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ error: err.message });
});

app.listen(port, () => {
    console.log(`Running server on http://localhost:${port}`);
})