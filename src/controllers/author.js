const Author = require('../models/author');

exports.getAllAuthors = (req, res) => {
  res.json(Author.getAll());
};

exports.getAuthorById = (req, res) => {
  const author = Author.getById(req.params.id);
  if (!author) return res.status(404).json({ error: 'Author not found' });
  res.json(author);
};

exports.createAuthor = (req, res) => {
  const newAuthor = Author.create(req.body);
  res.status(201).json(newAuthor);
};

exports.updateAuthor = (req, res) => {
  const updated = Author.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Author not found' });
  res.json(updated);
};

exports.deleteAuthor = (req, res) => {
  const success = Author.delete(req.params.id);
  if (!success) return res.status(404).json({ error: 'Author not found' });
  res.json({ message: 'Author deleted' });
};
