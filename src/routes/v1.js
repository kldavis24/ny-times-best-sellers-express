require('dotenv').config();

const express = require('express');
const router = express.Router();

const ExternalClient = require('../services/external/books/ExternalClient');
const BookService = require('../services/external/books/BookService');
const BookController = require('../controllers/BookController');
const ServiceConfig = require('../config/services');
const listValidation = require('../middleware/ListValidation');
const listAndDateValidation = require('../middleware/listAndDateValidation');

const apiClient = new ExternalClient(ServiceConfig.bookApi);
const bookService = new BookService(apiClient);
const bookController = new BookController(bookService);

router.get('/books', bookController.getBooks);
router.get('/lists', bookController.getLists);

router.get(
    '/books/list/:listName',
    listValidation,
    bookController.getBooksByList
);

router.get(
    '/books/list/:listName/date/:date',
    listAndDateValidation,
    bookController.getBooksByListAndDate
);

module.exports = router;