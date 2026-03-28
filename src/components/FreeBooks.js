import React from 'react';
import './FreeBooks.css';

const books = [
  {
    name: 'C Programming By Chittaranjan Mandal',
    fileUrl: '/ebooks/c progbychittramanmandal.pdf',
  },
  {
    name: 'C in Depth',
    fileUrl: '/ebooks/c in depth.pdf',
  },
  {
    name: 'Digital Electronics By B.Ram',
    fileUrl: '/ebooks/Digital Electronics by morris mano.pdf',
  },
  {
    name: 'Unix The Complete Reference',
    fileUrl: '/ebooks/Unix The complete Reference.pdf',
  },
  {
    name: 'Linux The Complete Reference',
    fileUrl: '/ebooks/Linux - The Complete Reference.pdf',
  },
  {
    name: 'Discrete Mathematics',
    fileUrl: '/ebooks/[Book] Discrete mathematics and its applications (2019)_0.pdf',
  },
];

const FreeBooks = () => {
  return (
    <section className="books-section" id="ebooks">
      <h2 className="books-heading">📚 Free E-Books</h2>
      <p className="books-subtext">Download curated books to boost your learning</p>

      <div className="books-grid">
        {books.map((book, index) => (
          <div key={index} className="book-card">
            <h3 className="book-name">{book.name}</h3>
            <a
              href={book.fileUrl}
              download
              className="download-btn"
            >
              Download
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FreeBooks;
