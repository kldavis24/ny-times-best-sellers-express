require('dotenv').config();

const express = require('express');
const app = express();
const hostConfig = require('./src/config/host');

const ServiceConfig = require('./src/config/services');
const ExternalClient = require('./src/services/external/books/ExternalClient');
const BookService = require('./src/services/external/books/BookService');
const { createBookHandlers } = require('./src/controllers/booksController');
const bookRoutes = require('./src/routes/v1');

const apiClient = new ExternalClient(ServiceConfig.bookApi);
const bookService = new BookService(apiClient);
const bookHandlers = createBookHandlers(bookService);

const booksRouter = bookRoutes(bookHandlers);

app.use('/api/v1/ny-times-best-sellers', booksRouter);

app.listen(hostConfig.port);