require('dotenv').config();
const express = require('express');
const cors = require('cors') //cors
const app = express();


app.use(express.json()); // Parse JSON bodies
app.use(cors("*"));


let todos = [
  { id: 1, task: "Learn Beginner's Phase", completed: false},
  { id: 2, task: "Perform The Assignments", completed: false },
];

// GET All – Read
app.get('/todos', (req, res) => {
  res.status(200).json(todos); // Send array as JSON
});

// POST New – Create
app.post('/todos', (req, res) => {
  const {task} = req.body;
  if (!task) return res.status(400).json({ error: 'Not found' });
  const newTodo = { id: todos.length + 1, task, completed : false }; // Auto-ID
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
});

// GET ONE
app.get('/todos/:id', (req, res) => {
  const id = parseInt( req.params.id);
  const todos = todos.find((t) => t.id !== id) 
  if (!todos) return res.status(404).json({ error: 'Not found' });
  res.status(200).json(todos); // Send array as JSON
});


// PATCH Update


app.patch('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  const todos = todos.find((t) => t.id !== id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: 'Not found' });
  res.status(204).send(); // Silent success
});


app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});

const PORT = process.env.PORT
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
s