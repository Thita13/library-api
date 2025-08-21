// src/app.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const bookRoutes = require('./routes/book');
const authorRoutes = require('./routes/author');
const categoryRoutes = require('./routes/category');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: '📚 Welcome to Library Management API' });
});

app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/categories', categoryRoutes);

app.use('/api/docs', (req, res) => {
  res.sendFile('hw1.pdf', { root: process.cwd() });
});

app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

app.use(errorHandler);

module.exports = app;
