const { readJSON, writeJSON } = require('../utils/fileHelper');
const { v4: uuid } = require('uuid');
const file = 'data/authors.json';
const bookModel = require('./book');

exports.getAll = () => {
  const authors = readJSON(file);
  return authors.map(a => ({
    ...a,
    books: bookModel.getAll().map(b => ({
      id: b.id,
      title: b.title,
      publishedYear: b.publishedYear
    }))
  }));
};

exports.getById = (id) => {
  const authors = readJSON(file);
  const author = authors.find(a => a.id === id);
  if (!author) return null;
  return {
    ...author,
    books: bookModel.getAll()
      .filter(b => b.authorId === id)
      .map(b => ({
        id: b.id,
        title: b.title,
        publishedYear: b.publishedYear
      }))
  };
};

exports.getBasicById = (id) => {
  const authors = readJSON(file);
  return authors.find(a => a.id === id) || null;
};


exports.create = (data) => {
  const authors = readJSON(file);
  const newAuthor = {
    id: uuid(),
    createdAt: new Date().toISOString(),
    ...data
  };
  authors.push(newAuthor);
  writeJSON(file, authors);
  return newAuthor;
};

exports.update = (id, data) => {
  const authors = readJSON(file);
  const index = authors.findIndex(a => a.id === id);
  if (index === -1) return null;
  authors[index] = { ...authors[index], ...data };
  writeJSON(file, authors);
  return authors[index];
};

exports.delete = (id) => {
  const authors = readJSON(file);
  const index = authors.findIndex(a => a.id === id);
  if (index === -1) return false;
  authors.splice(index, 1);
  writeJSON(file, authors);
  return true;
};
