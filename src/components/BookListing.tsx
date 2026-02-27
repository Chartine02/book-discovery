import { books } from "../data/books";
import BookCard from "./BookCard";

const BookListing = () => {
  return (
    <div className="min-w-0 flex-1">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    </div>
  );
};

export default BookListing;
