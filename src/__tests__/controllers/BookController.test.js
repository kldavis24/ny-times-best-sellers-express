const BookControllerFactory = require('../../controllers/BookController').createBookController;
// or if you exported as named: require('...').createBookController

describe('BookController', () => {
    let mockBookService;
    let controller;
    let mockReq;
    let mockRes;
    let mockNext;

    beforeEach(() => {
        mockBookService = {
            getBooks: jest.fn(),
            getLists: jest.fn(),
            getBooksByListName: jest.fn(),
            getBooksByListAndDate: jest.fn(),
        };

        controller = BookControllerFactory(mockBookService);

        mockReq = {
            params: {},
            validatedParams: {},
        };

        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };

        mockNext = jest.fn();
    });

    describe('getBooks', () => {
        it('returns 200 and data on success', async () => {
            const fakeBooks = [{ title: 'Book A' }, { title: 'Book B' }];
            mockBookService.getBooks.mockResolvedValue(fakeBooks);

            await controller.getBooks(mockReq, mockRes, mockNext);

            expect(mockBookService.getBooks).toHaveBeenCalledTimes(1);
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.json).toHaveBeenCalledWith({ data: fakeBooks });
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('calls next(error) when service rejects', async () => {
            const fakeError = new Error('API down');
            mockBookService.getBooks.mockRejectedValue(fakeError);

            await controller.getBooks(mockReq, mockRes, mockNext);

            expect(mockNext).toHaveBeenCalledWith(fakeError);
            expect(mockRes.status).not.toHaveBeenCalled();
        });
    });

    describe('getLists', () => {
        it('returns mapped lists', async () => {
            const fakeLists = [{ list_name: 'Fiction' }];
            mockBookService.getLists.mockResolvedValue(fakeLists);

            await controller.getLists(mockReq, mockRes, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.json).toHaveBeenCalledWith({ data: fakeLists });
        });
    });

    describe('getBooksByList', () => {
        it('passes listName param to service', async () => {
            mockReq.params.listName = 'hardcover-fiction';

            mockBookService.getBooksByListName.mockResolvedValue([{ title: 'Dune' }]);

            await controller.getBooksByList(mockReq, mockRes, mockNext);

            expect(mockBookService.getBooksByListName).toHaveBeenCalledWith('hardcover-fiction');
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                data: expect.any(Array),
            }));
        });
    });

    describe('getBooksByListAndDate', () => {
        it('uses validatedParams.date and params.listName', async () => {
            mockReq.params.listName = 'combined-print-and-e-book-fiction';
            mockReq.validatedParams = { date: '2025-02-09' };

            mockBookService.getBooksByListAndDate.mockResolvedValue([]);

            await controller.getBooksByListAndDate(mockReq, mockRes, mockNext);

            expect(mockBookService.getBooksByListAndDate)
                .toHaveBeenCalledWith('combined-print-and-e-book-fiction', '2025-02-09');
        });

        it('handles missing validatedParams gracefully (if your code allows it)', async () => {
            // depending on how much validation you want to test here
        });
    });
});