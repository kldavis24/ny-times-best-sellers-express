const { createBookHandlers } = require('../../controllers/booksController');
const ListName = require('../../services/external/books/objects/ListName');

const createMockRequest = (overrides = {}) => ({
    params: {},
    query: {},
    body: {},
    validatedParams: {},
    ...overrides,
});

const createMockResponse = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    res.send = jest.fn().mockReturnValue(res);

    return res;
};

const mockNext = jest.fn();

describe('booksController (functional handlers)', () => {
    let mockService;
    let handlers;

    beforeEach(() => {
        mockService = {
            getBooks: jest.fn(),
            getLists: jest.fn(),
            getBooksByListName: jest.fn(),
            getBooksByListAndDate: jest.fn(),
        };

        handlers = createBookHandlers(mockService);

        jest.clearAllMocks();
    });

    describe('getBooks', () => {
        it('returns 200 and data when service succeeds', async () => {
            const fakeBooks = [
                { title: 'Dune', author: 'Frank Herbert' },
                { title: 'Project Hail Mary', author: 'Andy Weir' },
            ];

            mockService.getBooks.mockResolvedValue(fakeBooks);

            const req = createMockRequest();
            const res = createMockResponse();

            await handlers.getBooks(req, res, mockNext);

            expect(mockService.getBooks).toHaveBeenCalledTimes(1);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ data: fakeBooks });
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('passes error to next() when service fails', async () => {
            const apiError = new Error('NYT API is down');

            mockService.getBooks.mockRejectedValue(apiError);

            const req = createMockRequest();
            const res = createMockResponse();

            await handlers.getBooks(req, res, mockNext);

            expect(mockNext).toHaveBeenCalledWith(apiError);
            expect(res.status).not.toHaveBeenCalled();
            expect(res.json).not.toHaveBeenCalled();
        });
    });

    describe('getLists', () => {
        it('returns mapped lists on success', async () => {
            const fakeLists = [
                { list_name: 'Hardcover Fiction', display_name: 'Hardcover Fiction' },
            ];

            mockService.getLists.mockResolvedValue(fakeLists);

            const req = createMockRequest();
            const res = createMockResponse();

            await handlers.getLists(req, res, mockNext);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ data: fakeLists });
        });
    });

    describe('getBooksByList', () => {
        it('passes listName from params and returns books', async () => {
            const listName = ListName.AudioFiction;
            const fakeBooks = [{ title: 'The Silent Patient' }];

            mockService.getBooksByListName.mockResolvedValue(fakeBooks);

            const req = createMockRequest({ params: { listName } });
            const res = createMockResponse();

            await handlers.getBooksByList(req, res, mockNext);

            expect(mockService.getBooksByListName).toHaveBeenCalledWith(listName);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ data: fakeBooks });
        });
    });

    describe('getBooksByListAndDate', () => {
        it('uses validatedParams.date and params.listName', async () => {
            const listName = ListName.HardcoverNonfiction;
            const date = '2026-02-01';
            const fakeBooks = [];

            mockService.getBooksByListAndDate.mockResolvedValue(fakeBooks);

            const req = createMockRequest({
                params: { listName },
                validatedParams: { date },
            });

            const res = createMockResponse();

            await handlers.getBooksByListAndDate(req, res, mockNext);

            expect(mockService.getBooksByListAndDate).toHaveBeenCalledWith(listName, date);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ data: fakeBooks });
        });
    });

    describe('getBooksByListAndDate', () => {
        it('calls service with listName and date from params when both are present', async () => {
            const listName = ListName.Business;
            const date = '2026-02-17';

            const fakeBooks = [
                { title: 'Example Book', author: 'Test Author' }
            ];

            mockService.getBooksByListAndDate.mockResolvedValue(fakeBooks);

            const req = createMockRequest({
                params: { listName },
                validatedParams: { date },
            });

            const res = createMockResponse();

            await handlers.getBooksByListAndDate(req, res, mockNext);

            expect(mockService.getBooksByListAndDate).toHaveBeenCalledWith(listName, date);
            expect(mockService.getBooksByListAndDate).toHaveBeenCalledTimes(1);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ data: fakeBooks });
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('passes through any service error to next()', async () => {
            const listName = 'hardcover-fiction';
            const date = '2026-01-05';
            const serviceError = new Error('Service unavailable');

            mockService.getBooksByListAndDate.mockRejectedValue(serviceError);

            const req = createMockRequest({
                params: { listName, date },
            });
            const res = createMockResponse();

            await handlers.getBooksByListAndDate(req, res, mockNext);

            expect(mockNext).toHaveBeenCalledWith(serviceError);
            expect(res.status).not.toHaveBeenCalled();
            expect(res.json).not.toHaveBeenCalled();
        });
    });
});