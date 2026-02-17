require('dotenv').config();

const express = require('express');
const router = express.Router();

const listValidation = require('../middleware/ListValidation');
const listAndDateValidation = require('../middleware/listAndDateValidation');

module.exports = (handlers) => {
    router.get('/books', handlers.getBooks);

    router.get('/lists', handlers.getLists);

    router.get(
        '/books/list/:listName',
        listValidation,
        handlers.getBooksByList
    );

    router.get(
        '/books/list/:listName/date/:date',
        listAndDateValidation,
        handlers.getBooksByListAndDate
    );

    return router;
};