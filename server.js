const express = require("express");
const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// In-memory "database" (resets when the server restarts)
let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho" },
];
let nextId = 3;

// GET /books -> return all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id -> return one book (bonus)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.status(200).json(book);
});

// POST /books -> add a new book
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "title and author are required" });
  }
  const newBook = { id: nextId++, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id -> update a book by id
app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });

  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  res.status(200).json(book);
});

// DELETE /books/:id -> remove a book by id
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const deleted = books.splice(index, 1)[0];
  res.status(200).json({ message: "Book deleted", book: deleted });
});

// Error handler (e.g. invalid JSON body)
app.use((err, req, res, next) => {
  res.status(400).json({ message: "Invalid request", error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
