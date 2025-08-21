const Book = require('../models/book');

exports.getAllBooks = (req, res) => {
  const books = Book.getAll();
  res.json({
    success: true,
    message: "Books retrieved successfully",
    data: books,
    count: books.length
  });
};

exports.getBookById = (req, res) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
      error: {
        code: "NOT_FOUND",
        details: `Book with ID '${req.params.id}' does not exist`
      }
    });
  }
  res.json({
    success: true,
    message: "Book retrieved successfully",
    data: book
  });
};

exports.createBook = (req, res) => {
  const newBook = Book.create(req.body);
  res.status(201).json({
    success: true,
    message: "Book created successfully",
    data: newBook
  });
};

exports.updateBook = (req, res) => {
  const updatedBook = Book.update(req.params.id, req.body);
  if (!updatedBook) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
      error: {
        code: "NOT_FOUND",
        details: `Book with ID '${req.params.id}' does not exist`
      }
    });
  }
  res.json({
    success: true,
    message: "Book updated successfully",
    data: updatedBook
  });
};

exports.deleteBook = (req, res) => {
  const success = Book.delete(req.params.id);
  if (!success) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
      error: {
        code: "NOT_FOUND",
        details: `Book with ID '${req.params.id}' does not exist`
      }
    });
  }
  res.json({
    success: true,
    message: "Book deleted successfully"
  });
};
