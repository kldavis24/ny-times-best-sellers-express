class Book {
    constructor({ title, author, publisher, description, rank, weeks_on_list, isbns }) {
        this.title = title;
        this.author = author;
        this.publisher = publisher;
        this.description = description;
        this.rank = rank;
        this.weeks_on_list = weeks_on_list;
        this.isbns = isbns
    }
}

module.exports = Book;