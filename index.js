// index.js
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear" },
  { id: 2, title: "Think and Grow Rich", author: "Napoleon Hill" }
];


app.get('/books', (req, res) => {
  res.json(books);
});


app.post('/books', (req, res) => {
  const book = req.body;
  books.push(book);
  res.status(201).send("Book added successfully");
});


app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const updatedBook = req.body;
  books = books.map(book => book.id === bookId ? updatedBook : book);
  res.send("Book updated successfully");
});


app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  books = books.filter(book => book.id !== bookId);
  res.send("Book deleted successfully");
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
