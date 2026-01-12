const pool = require("../config/db");

exports.createBook = async (req, res) => {
  const { title, author } = req.body;

  await pool.query(
    "INSERT INTO books (title, author, user_id) VALUES (?, ?, ?)",
    [title, author, req.userId]
  );

  res.status(201).json({ message: "Book created" });
};

exports.getBooks = async (req, res) => {
  const [books] = await pool.query("SELECT * FROM books WHERE user_id = ?", [
    req.userId,
  ]);
  res.json(books);
};

exports.updateBook = async (req, res) => {
  const { title, author } = req.body;

  await pool.query(
    "UPDATE books SET title=?, author=? WHERE id=? AND user_id=?",
    [title, author, req.params.id, req.userId]
  );

  res.json({ message: "Book updated" });
};

exports.deleteBook = async (req, res) => {
  await pool.query("DELETE FROM books WHERE id=? AND user_id=?", [
    req.params.id,
    req.userId,
  ]);

  res.json({ message: "Book deleted" });
};
