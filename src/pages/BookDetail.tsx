import { useParams, Link } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import { resolveCoverUrl } from "../utils/bookCover";
import { books } from "../data/books";

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
//   const readTracked = useRef(false);

//   useEffect(() => {
//     if (id && !readTracked.current) {
//       readTracked.current = true;
//       apiFetch(`/books/${id}/read`, { method: "PATCH" }).catch(() => {
//       });
//     }
//   }, [id]);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="py-10 text-center text-tertiary">
        Book not found.{" "}
        <Link to="/" className="text-blue hover:underline">
          Go back
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 py-4 sm:py-6 flex-1 min-w-0">
          <div className="w-full sm:w-36 md:w-48 shrink-0 mx-auto sm:mx-0">
            <img
              src={resolveCoverUrl(book.coverUrl)}
              alt={book.title}
              className="w-full max-w-[192px] sm:max-w-none aspect-3/4 object-cover rounded-lg"
            />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-primary wrap-break-words">{book.title}</h1>
            <p className="text-tertiary mt-1 text-sm sm:text-base">By {book.author}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <StarIcon sx={{ fontSize: 20 }} />
              <span className="font-medium">{book.rating}</span>
              <span className="text-tertiary text-sm">
                {(book.reviewCount ?? 0).toLocaleString()} Reviews
              </span>
            </div>
            <p className="text-xs sm:text-sm text-secondary mt-2">
              {book.genre} · {book.publishedAt}
            </p>
            <p className="mt-4 text-secondary text-sm sm:text-base wrap-break-words">{book.description}</p>
            <Link to="/" className="text-blue hover:underline mt-6 inline-block">
              ← Back to books
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
