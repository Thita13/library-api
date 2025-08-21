const { readJSON, writeJSON } = require('../utils/fileHelper');
const { v4: uuid } = require('uuid');
const file = 'data/categories.json';
const bookModel = require('./book');

exports.getAll = () => {
  const categories = readJSON(file);
  return categories.map(c => ({
    ...c,
    books: bookModel.getAll()
      .filter(b => b.categoryId === c.id)
      .map(b => ({
        id: b.id,
        title: b.title,
        publishedYear: b.publishedYear
      }))
  }));
};

exports.getById = (id) => {
  const categories = readJSON(file);
  const category = categories.find(c => c.id === id);
  if (!category) return null;
  return {
    ...category,
    books: bookModel.getAll()
      .filter(b => b.categoryId === id)
      .map(b => ({
        id: b.id,
        title: b.title,
        publishedYear: b.publishedYear
      }))
  };
};

exports.getBasicById = (id) => {
  const categories = readJSON(file);
  return categories.find(c => c.id === id) || null;
};

exports.create = (data) => {
  const categories = readJSON(file);
  const newCategory = {
    id: uuid(),
    createdAt: new Date().toISOString(),
    ...data
  };
  categories.push(newCategory);
  writeJSON(file, categories);
  return newCategory;
};

exports.update = (id, data) => {
  const categories = readJSON(file);
  const index = categories.findIndex(c => c.id === id);
  if (index === -1) return null;
  categories[index] = { ...categories[index], ...data };
  writeJSON(file, categories);
  return categories[index];
};

exports.delete = (id) => {
  const categories = readJSON(file);
  const index = categories.findIndex(c => c.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  writeJSON(file, categories);
  return true;
};
