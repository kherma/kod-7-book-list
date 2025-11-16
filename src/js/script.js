'use strict';
// --- SELECTS ---

const select = {
  templateOf: {
    book: '#template-book',
  },
  containerOf: {
    booksList: '.books-list',
    filters: '.filters',
  },
};

// --- CLASS NAMES ---

const classNames = {
  book: {
    img: 'book__image',
    favorite: 'favorite',
    hidden: 'hidden',
  },
};

// --- TEMPLATES ---

const templates = {
  book: Handlebars.compile(
    document.querySelector(select.templateOf.book).innerHTML
  ),
};

class BooksList {
  constructor() {
    const thisBooksList = this;

    thisBooksList.initData();
    thisBooksList.getElements();
    thisBooksList.render();
    thisBooksList.initActions();
  }

  initData() {
    const thisBooksList = this;
    thisBooksList.data = dataSource.books;

    thisBooksList.favorites = [];
    thisBooksList.filters = [];
  }

  getElements() {
    const thisBooksList = this;

    thisBooksList.dom = {};

    thisBooksList.dom.booksList = document.querySelector(
      select.containerOf.booksList
    );

    thisBooksList.dom.filters = document.querySelector(
      select.containerOf.filters
    );
  }

  render() {
    const thisBooksList = this;

    for (const bookData of thisBooksList.data) {
      bookData.ratingBgc = thisBooksList.determineRatingBgc(bookData.rating);
      bookData.ratingWidth = bookData.rating * 10;

      const generatedHTML = templates.book(bookData);
      const element = utils.createDOMFromHTML(generatedHTML);
      thisBooksList.dom.booksList.appendChild(element);
    }
  }

  determineRatingBgc(rating) {
    if (rating <= 6)
      return 'linear-gradient(to bottom,  #fefcea 0%, #f1da36 100%);';
    else if (rating > 6 && rating <= 8)
      return 'linear-gradient(to bottom, #b4df5b 0%,#b4df5b 100%);';
    else if (rating > 8 && rating <= 9)
      return 'linear-gradient(to bottom, #299a0b 0%, #299a0b 100%);';
    else return 'linear-gradient(to bottom, #ff0084 0%,#ff0084 100%);';
  }

  filterBooks() {
    const thisBooksList = this;

    for (const book of thisBooksList.data) {
      const bookElem = thisBooksList.dom.booksList.querySelector(
        `[data-id="${book.id}"]`
      );

      let shouldHide = false;

      for (const filter of thisBooksList.filters) {
        if (!book.details[filter]) {
          shouldHide = true;
          break;
        }
      }

      bookElem.classList.toggle(classNames.book.hidden, shouldHide);
    }
  }

  initActions() {
    const thisBooksList = this;

    // FAVORITES
    thisBooksList.dom.booksList.addEventListener('dblclick', function (e) {
      e.preventDefault();

      const bookImgWrapper = e.target.offsetParent;

      if (bookImgWrapper.classList.contains(classNames.book.img)) {
        const id = bookImgWrapper.dataset.id;

        bookImgWrapper.classList.toggle(classNames.book.favorite);

        if (!thisBooksList.favorites.includes(id)) {
          thisBooksList.favorites.push(id);
        } else {
          const i = thisBooksList.favorites.indexOf(id);
          thisBooksList.favorites.splice(i, 1);
        }
      }
    });

    // FILTERS
    thisBooksList.dom.filters.addEventListener('change', function (e) {
      const value = e.target.value;

      if (e.target.checked) {
        thisBooksList.filters.push(value);
      } else {
        const index = thisBooksList.filters.indexOf(value);
        thisBooksList.filters.splice(index, 1);
      }

      thisBooksList.filterBooks();
    });
  }
}

const app = new BooksList();
