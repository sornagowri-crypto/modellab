const Book = require('../models/Book');

exports.addBook = async (req, res) => {
  try {
    const { title, author, year } = req.body;

    if (!title || !author || !year) {
      return res.json({ message: 'Fill all fields' });
    }

    await Book.create({ title, author, year });
    res.json({ message: 'Book added' });
  } catch (err) {
    res.json({ message: 'Error adding book' });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.json([]);
  }
};

exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, year } = req.body;

    if (!title || !author || !year) {
      return res.json({ message: 'Fill all fields' });
    }

    await Book.findByIdAndUpdate(id, { title, author, year });
    res.json({ message: 'Book updated' });
  } catch (err) {
    res.json({ message: 'Error updating book' });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await Book.findByIdAndDelete(id);
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.json({ message: 'Error deleting book' });
  }
};
