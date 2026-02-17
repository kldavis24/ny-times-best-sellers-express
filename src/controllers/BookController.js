const ExternalClient = require('../services/external/books/ExternalClient');
const BookService = require('../services/external/books/BookService');
const serviceConfig = require('../config/services');

const apiClient = new ExternalClient(serviceConfig.bookApi);
const bookService = new BookService(apiClient);

class BookController {
    async getBooks(req, res, next) {
        try {
            const books = await bookService.getBooks();

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    }

    async getLists(req, res, next) {
        try {
            const lists = await bookService.getLists();

            return res.status(200).json({ data: lists });
        } catch (error) {
            next(error);
        }
    }

    async getBooksByList(req, res, next) {
        try {
            const books = await bookService.getBooksByListName(req.params.listName);

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    }

    async getBooksByListAndDate(req, res, next) {
        try {
            const { date } = req.validatedParams;

            const { listName } = req.params;

            const books = await bookService.getBooksByListAndDate(listName, date);

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = BookController;
