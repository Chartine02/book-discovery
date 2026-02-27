import type { Book } from "../types/book";
import BookCard from "./BookCard";

const books: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    coverUrl:
      "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1602190253l/52578297.jpg",
    genre: "Fiction",
    publishedAt: "2024-01-15",
    rating: 4.5,
    reviewCount: 12453,
    description:
      "Between life and death there is a library, and within that library, the shelves go on forever.",
    readCount: 3420,
    createdAt: "12:23:00",
  },
  {
    id: "2",
    title: "Project Hail Mary",
    author: "Andy Weir",
    coverUrl:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1764703833i/54493401.jpg",
    genre: "Science Fiction",
    publishedAt: "2024-02-20",
    rating: 4.8,
    reviewCount: 8921,
    description:
      "A lone astronaut must save the earth from disaster in this high-stakes sci-fi thriller.",
    readCount: 2890,
    createdAt: "12:23:00",
  },
];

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
