const BookMapper = require('./mappers/BookMapper');
const ListMapper = require('./mappers/ListMapper');

class BookService {
    constructor(apiClient) {
        this.api = apiClient;
    }

    async getLists() {
        const response = await this.api.get('/svc/books/v3/lists/overview.json');

        this._validateResponse(response);

        return response.results?.lists?.map(ListMapper.fromExternal);
    }

    async getBooks() {
        const response = await this.api.get('/svc/books/v3/lists/overview.json');

        this._validateResponse(response);

        const lists = response?.results?.lists;
        const books = lists?.map(list => list.books);

        return books[0]?.map(BookMapper.fromExternal);
    }

    async getBooksByListName(listName) {
        const response = await this.api.get(`/svc/books/v3/lists/current/${listName}.json`);

        this._validateResponse(response);

        return response?.results?.books?.map(BookMapper.fromExternal);
    }

    async getBooksByListAndDate(listName, date) {
        const response = await this.api.get(`/svc/books/v3/lists/${date}/${listName}.json`);

        this._validateResponse(response);

        return response?.results?.books?.map(BookMapper.fromExternal);
    }

    _validateResponse(response) {
        if (!response || response.status != 'OK' || !response.results) {
            throw new Error('Invalid response from Book API');
        }
    }
}

module.exports = BookService;
