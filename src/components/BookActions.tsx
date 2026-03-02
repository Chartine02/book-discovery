import { Link } from "react-router-dom";
import { Routes } from "../routes/router";
import { useDeleteBook } from "../hooks/useDeleteBook";
import { useAuth } from "../context/useAuth";
import Button from "./ui/Button";

interface BookActionsProps {
  bookId: string;
  ownerUsername: string;
}

const BookActions = ({ bookId, ownerUsername }: BookActionsProps) => {
  const { handleDelete, isDeleting } = useDeleteBook();
  const { username } = useAuth();

  if (!username || username !== ownerUsername) return null;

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
