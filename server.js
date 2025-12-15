const express = require("express");
const app = express();
const booksRouter = require("./src/routes/books");
const authRouter = require("./src/routes/auth");

app.use(express.json());

app.use("/", booksRouter);
app.use("/auth", authRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Book Review server running on port ${PORT}`);
});


