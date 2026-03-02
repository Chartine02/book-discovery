import { useBooksContext } from "../context/useBooksContext";
import BookCard from "./BookCard";

const BookListing = () => {
  const { books, loading, error, refetch } = useBooksContext();

  if (loading)
    return (
      <div className="min-w-0 flex-1 flex items-center justify-center py-20">
        <p className="text-tertiary text-sm">Loading books…</p>
      </div>
    );

  if (error)
    return (
      <div className="min-w-0 flex-1 flex flex-col items-center justify-center py-20 gap-3">
        <p className="text-secondary font-medium">Could not load books</p>
        <button
          onClick={refetch}
          className="text-sm border border-tertiary rounded-lg px-4 py-1.5 hover:border-secondary transition-colors"
        >
          Try again
        </button>
      </div>
    );

  if (!books.length)
    return (
      <div className="min-w-0 flex-1 flex items-center justify-center py-20">
        <p className="text-tertiary text-sm">No books found.</p>
      </div>
    );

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
