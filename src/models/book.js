const { readJSON, writeJSON } = require('../utils/fileHelper');
const { v4: uuid } = require('uuid');
const authorModel = require('./author');
const categoryModel = require('./category');

const file = 'data/books.json';

exports.getAll = () => {
  const books = readJSON(file);
  return books.map(book => ({
    ...book,
    author: authorModel.getBasicById(book.authorId),
    category: categoryModel.getBasicById(book.categoryId)
  }));
};

exports.getById = (id) => {
  const books = readJSON(file);
  const book = books.find(b => b.id === id);
  if (!book) return null;
  return {
    ...book,
    author: authorModel.getBasicById(book.authorId),
    category: categoryModel.getBasicById(book.categoryId)
  };
};

exports.create = (data) => {
  const books = readJSON(file);
  const newBook = {
    id: uuid(),
    createdAt: new Date().toISOString(),
    ...data
  };
  books.push(newBook);
  writeJSON(file, books);
  return newBook;
};

exports.update = (id, data) => {
  const books = readJSON(file);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;
  books[index] = { ...books[index], ...data };
  writeJSON(file, books);
  return books[index];
};

exports.delete = (id) => {
  const books = readJSON(file);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  writeJSON(file, books);
  return true;
};
