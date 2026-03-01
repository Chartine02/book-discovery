import { Link } from "react-router-dom";
import { Routes } from "../routes/router";
import { useDeleteBook } from "../hooks/useDeleteBook";
import Button from "./ui/Button";

interface BookActionsProps {
  bookId: string;
}

const BookActions = ({ bookId }: BookActionsProps) => {
  const { handleDelete, isDeleting } = useDeleteBook();

  return (
    <div className="flex gap-3 mt-6">
      <Link to={Routes.EDIT_BOOK.replace(":id", bookId)}>
        <Button text="Edit" />
      </Link>
      <Button
        variant="danger"
        text={isDeleting ? "Deleting…" : "Delete"}
        onClick={() => handleDelete(bookId)}
      />
    </div>
  );
};

export default BookActions;
