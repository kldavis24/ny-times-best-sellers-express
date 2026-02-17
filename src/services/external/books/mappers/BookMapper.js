const Book = require('../../../../models/Book');

class BookMapper {
    static fromExternal(data) {
        return new Book({
            title: data.title,
            author: data.author,
            publisher: data.publisher,
            description: data.description,
            rank: data.rank,
            weeks_on_list: data.weeks_on_list,
            isbns: data.isbns,
        });
    }
}

module.exports = BookMapper;
