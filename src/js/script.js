// Selectors

const select = {
  templateOf: {
    book: '#template-book',
  },
  books: {
    list: '.books-list',
  },
  form: {
    filters: '.filters',
  },
};

// Classes

const className = {
  book: {
    img: 'book__image',
    favorite: 'favorite',
    hidden: 'hidden',
  },
};

// Handlebars Templates

const templates = {
  bookList: Handlebars.compile(
    document.querySelector(select.templateOf.book).innerHTML
  ),
};

// References

const references = {
  booksList: document.querySelector(select.books.list),
  formFilters: document.querySelector(select.form.filters),
};

// Data

const { books } = dataSource;

const favoriteBooks = [];
const filters = [];

// Utils

function determineRatingBgc(rating) {
  if (rating <= 6)
    return 'linear-gradient(to bottom,  #fefcea 0%, #f1da36 100%);';
  else if (rating > 6 && rating <= 8)
    return 'linear-gradient(to bottom, #b4df5b 0%,#b4df5b 100%);';
  else if (rating > 8 && rating <= 9)
    return 'linear-gradient(to bottom, #299a0b 0%, #299a0b 100%);';
  else return 'linear-gradient(to bottom, #ff0084 0%,#ff0084 100%);';
}

function render() {
  books.forEach((book) => {
    const { rating } = book;
    book.ratingBgc = determineRatingBgc(rating);
    book.ratingWidth = rating * 10;

    const generatedHTML = templates.bookList(book);
    const element = utils.createDOMFromHTML(generatedHTML);
    references.booksList.appendChild(element);
  });
}

render();

function filterBooks() {
  books.forEach((book) => {
    const bookElement = references.booksList.querySelector(
      `[data-id='${book.id}']`
    );

    let shouldBeHidden = false;

    filters.forEach((filter) => {
      if (!book.details[filter]) {
        shouldBeHidden = true;
      }
    });

    bookElement.classList.toggle(className.book.hidden, shouldBeHidden);
  });
}

function initActions() {
  references.booksList.addEventListener('dblclick', function (e) {
    e.preventDefault();

    const bookImgWrapper = e.target.offsetParent;

    if (bookImgWrapper.classList.contains(className.book.img)) {
      bookImgWrapper.classList.toggle(className.book.favorite);
      const bookID = bookImgWrapper.dataset.id;
      const bookIndex = favoriteBooks.indexOf(bookID);

      if (bookIndex === -1) {
        favoriteBooks.push(bookID);
      } else {
        favoriteBooks.splice(bookIndex, 1);
      }
    }
  });

  references.formFilters.addEventListener('change', function (e) {
    if (e.target.checked) {
      filters.push(e.target.value);
    } else {
      const filterIndex = filters.indexOf(e.target.value);
      filters.splice(filterIndex, 1);
    }

    filterBooks();
  });
}

initActions();
