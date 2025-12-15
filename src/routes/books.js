const express = require("express");
const router = express.Router();
const books = require("../data/books");

// Task 1: Get the book list available in the shop
router.get("/books", (req, res) => {
  return res.status(200).json(books);
});

// Task 2: Get the books based on ISBN
router.get("/books/isbn/:isbn", (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book);
});

// Task 3: Get all books by Author
router.get("/books/author/:author", (req, res) => {
  const { author } = req.params;
  const values = Object.values(books);
  const result = values.filter(
    (book) => book.author.toLowerCase() === author.toLowerCase()
  );
  return res.status(200).json(result);
});

// Task 4: Get all books based on Title
router.get("/books/title/:title", (req, res) => {
  const { title } = req.params;
  const values = Object.values(books);
  const result = values.filter(
    (book) => book.title.toLowerCase() === title.toLowerCase()
  );
  return res.status(200).json(result);
});

// Task 5: Get book Review
router.get("/books/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book.reviews || {});
});

module.exports = router;


