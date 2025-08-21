const Category = require('../models/category');

exports.getAllCategories = (req, res) => {
  res.json(Category.getAll());
};

exports.getCategoryById = (req, res) => {
  const cat = Category.getById(req.params.id);
  if (!cat) return res.status(404).json({ error: 'Category not found' });
  res.json(cat);
};

exports.createCategory = (req, res) => {
  const newCat = Category.create(req.body);
  res.status(201).json(newCat);
};

exports.updateCategory = (req, res) => {
  const updated = Category.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Category not found' });
  res.json(updated);
};

exports.deleteCategory = (req, res) => {
  const success = Category.delete(req.params.id);
  if (!success) return res.status(404).json({ error: 'Category not found' });
  res.json({ message: 'Category deleted' });
};
