import { Link } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";
import { resolveCoverUrl } from "../utils/bookCover";
import type { Book } from "../types/book";
import { Routes } from "../routes/router";

interface BookCardProps {
  book: Book;
}

const BookCard = ({ book }: BookCardProps) => (
  <article className="rounded-xl overflow-hidden bg-white shadow-lg min-w-0">
    <div className="relative aspect-3/4">
      <img
        src={resolveCoverUrl(book.coverUrl)}
        alt={book.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between text-white">
        <button className="self-end w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 flex items-center justify-center border border-primary/20 shrink-0">
          <FavoriteBorderIcon sx={{ fontSize: 16, color: "black" }} />
        </button>
        <div className="min-w-0">
          <h3 className="font-serif text-base sm:text-lg font-medium line-clamp-2">
            {book.title}
          </h3>
          <p className="text-xs sm:text-sm opacity-90 truncate">
            — {book.author}
          </p>
        </div>
      </div>
    </div>
    <div className="p-3 sm:p-4">
      <p className="text-xs sm:text-sm text-tertiary truncate">
        By {book.author}
      </p>
      <Link to={Routes.BOOK_DETAIL.replace(":id", book.id)}>
        <h2 className="font-bold text-blue text-sm sm:text-base truncate mt-1 hover:underline">
          {book.title}
        </h2>
      </Link>
      <p className="text-xs text-tertiary/80 truncate mt-0.5">{book.genre}</p>
      <div className="flex items-center gap-1.5 mt-2 text-xs sm:text-sm">
        <StarIcon sx={{ fontSize: 18, color: "black" }} />
        <span className="font-medium">{book.rating}</span>
        <span className="text-tertiary">
          {(book.reviewCount ?? 0).toLocaleString()} Reviews
        </span>
      </div>
    </div>
  </article>
);

export default BookCard;
