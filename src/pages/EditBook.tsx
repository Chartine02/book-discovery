import { useParams, Link } from "react-router-dom";
import { useBook } from "../hooks/useBook";
import EditBookForm from "../components/EditBookForm";

const EditBook = () => {
  const { id } = useParams<{ id: string }>();
  const { book, loading, error } = useBook(id);

  if (loading) return <p className="text-secondary text-sm">Loading…</p>;
  if (error) return <p className="text-red-500 text-sm">{error}</p>;
  if (!book) return (
    <p className="text-tertiary text-sm">
      Book not found.{" "}
      <Link to="/" className="text-blue hover:underline">Go back</Link>
    </p>
  );

  return (
    <div>
      <h1 className="text-xl font-bold text-primary mb-6">Edit "{book.title}"</h1>
      <EditBookForm book={book} />
    </div>
  );
};

export default EditBook;
