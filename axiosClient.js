const axios = require("axios");

const BASE_URL = "http://localhost:3000";

// Task 10: Get all books using async callback function
function getAllBooksCallback(callback) {
  (async () => {
    try {
      const response = await axios.get(`${BASE_URL}/books`);
      callback(null, response.data);
    } catch (error) {
      callback(error);
    }
  })();
}

// Task 11: Search by ISBN using Promises
function getBookByIsbnPromise(isbn) {
  return axios.get(`${BASE_URL}/books/isbn/${isbn}`).then((response) => {
    return response.data;
  });
}

// Task 12: Search by Author using async/await
async function getBooksByAuthorAsync(author) {
  const response = await axios.get(`${BASE_URL}/books/author/${author}`);
  return response.data;
}

// Task 13: Search by Title using async/await
async function getBooksByTitleAsync(title) {
  const response = await axios.get(`${BASE_URL}/books/title/${title}`);
  return response.data;
}

// Simple demo usage when running this file directly
if (require.main === module) {
  getAllBooksCallback((err, data) => {
    if (err) {
      console.error("Error in Task 10:", err.message);
    } else {
      console.log("Task 10 - All books:", data);
    }

    getBookByIsbnPromise("978000000001")
      .then((book) => {
        console.log("Task 11 - Book by ISBN:", book);
        return getBooksByAuthorAsync("John Doe");
      })
      .then((booksByAuthor) => {
        console.log("Task 12 - Books by author:", booksByAuthor);
        return getBooksByTitleAsync("Node.js Basics");
      })
      .then((booksByTitle) => {
        console.log("Task 13 - Books by title:", booksByTitle);
      })
      .catch((error) => {
        console.error("Client error:", error.message);
      });
  });
}

module.exports = {
  getAllBooksCallback,
  getBookByIsbnPromise,
  getBooksByAuthorAsync,
  getBooksByTitleAsync
};


