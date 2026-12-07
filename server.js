const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', year: 2008, available: true },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', year: 1999, available: true },
];
let nextId = 3;


app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json(book);
});


app.post('/books', (req, res) => {
  const { title, author, year } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  const newBook = { id: nextId++, title, author, year, available: true };
  books.push(newBook);
  res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const { title, author, year } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  book.title = title;
  book.author = author;
  book.year = year;
  res.json(book);
});


app.patch('/books/:id/borrow', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  book.available = false;
  res.json(book);
});


app.patch('/books/:id/return', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  book.available = true;
  res.json(book);
});


app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const [removed] = books.splice(index, 1);
  res.json(removed);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});