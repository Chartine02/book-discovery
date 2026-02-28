import { useBooksContext } from "../context/useBooksContext";
import BookCard from "./BookCard";

const BookListing = () => {
  const { books, loading, error } = useBooksContext();

  if (loading) return <p className="text-secondary text-sm">Loading books…</p>;
  if (error) return <p className="text-red-500 text-sm">{error}</p>;
  if (!books.length) return <p className="text-secondary text-sm">No books found.</p>;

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
