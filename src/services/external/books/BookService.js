const BookMapper = require('./mappers/BookMapper');
const ListMapper = require('./mappers/ListMapper');

class BookService {
    constructor(apiClient) {
        this.api = apiClient;
    }

    async getLists() {
        const response = await this.api.get('/svc/books/v3/lists/overview.json');

        return response.results?.lists?.map(ListMapper.fromExternal);
    }

    async getBooks() {
        const response = await this.api.get('/svc/books/v3/lists/overview.json');

        const lists = response?.results?.lists;
        const books = lists?.map(list => list.books);

        return books[0]?.map(BookMapper.fromExternal);
    }

    async getBooksByListName(listName) {
        const response = await this.api.get(`/svc/books/v3/lists/current/${listName}.json`);

        return response?.results?.books?.map(BookMapper.fromExternal);
    }

    async getBooksByListAndDate(listName, date) {
        const response = await this.api.get(`/svc/books/v3/lists/${date}/${listName}.json`);

        return response?.results?.books?.map(BookMapper.fromExternal);
    }
}

module.exports = BookService;
