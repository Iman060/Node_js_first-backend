const express = require("express");
const router = express.Router();
const books = require("../data/books");
const { users, findUser } = require("../data/users");
const { authenticateToken, generateToken } = require("../middleware/auth");

// Task 6: Register New user
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const existing = findUser(username);
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res.status(201).json({ message: "User registered successfully" });
});

// Task 7: Login as a Registered user (JWT)
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = findUser(username);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = generateToken(username);
  return res.status(200).json({ token });
});

// All routes below this line require JWT
router.use(authenticateToken);

// Task 8: Add/Modify a book review
router.put("/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const username = req.user.username;

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!review) {
    return res.status(400).json({ message: "Review text is required" });
  }

  if (!book.reviews) {
    book.reviews = {};
  }

  book.reviews[username] = review;

  return res.status(200).json({
    message: "Review added/updated successfully",
    reviews: book.reviews
  });
});

// Task 9: Delete book review added by that particular user
router.delete("/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const username = req.user.username;

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews || !book.reviews[username]) {
    return res.status(404).json({ message: "Review by this user not found" });
  }

  delete book.reviews[username];

  return res.status(200).json({
    message: "Review deleted successfully",
    reviews: book.reviews
  });
});

module.exports = router;


