const createBookHandlers = (bookService) => ({
    getBooks: async (req, res, next) => {
        try {
            const books = await bookService.getBooks();

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    },

    getLists: async (req, res, next) => {
        try {
            const lists = await bookService.getLists();

            return res.status(200).json({ data: lists });
        } catch (error) {
            next(error);
        }
    },

    getBooksByList: async (req, res, next) => {
        try {
            const books = await bookService.getBooksByListName(req.params.listName);

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    },

    getBooksByListAndDate: async (req, res, next) => {
        try {
            const date = req.validatedParams?.date;
            const listName = req.params.listName;

            const books = await bookService.getBooksByListAndDate(listName, date);

            return res.status(200).json({ data: books });
        } catch (error) {
            next(error);
        }
    },
});

module.exports = { createBookHandlers };
