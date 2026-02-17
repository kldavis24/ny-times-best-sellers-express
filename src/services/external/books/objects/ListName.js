const ListName = {
    CombinedPrintAndEbookFiction: 'combined-print-and-e-book-fiction',
    CombinedPrintAndEbookNonfiction: 'combined-print-and-e-book-nonfiction',
    HardcoverFiction: 'hardcover-fiction',
    HardcoverNonfiction: 'hardcover-nonfiction',
    PaperbackTradeFiction: 'trade-fiction-paperback',
    PaperbackNonfiction: 'paperback-nonfiction',
    AdviceHowToAndMisc: 'advice-how-to-and-miscellaneous',
    ChildrensMiddleGradeHardcover: 'childrens-middle-grade-hardcover',
    ChildrensPictureBooks: 'picture-books',
    ChildrensAndYoungAdultSeries: 'series-books',
    YoungAdultHardcover: 'young-adult-hardcover',
    AudioFiction: 'audio-fiction',
    AudioNonfiction: 'audio-nonfiction',
    Business: 'business-books',
    GraphicBooksAndManga: 'graphic-books-and-manga',
    MassMarket: 'mass-market-monthly',
    MiddleGradePaperback: 'middle-grade-paperback-monthly',
    YoungAdultPaperback: 'young-adult-paperback-monthly',
};

ListName.tryFrom = function (value) {
    return Object.values(ListName).includes(value) ? true : false;
};

Object.freeze(ListName);

module.exports = ListName;