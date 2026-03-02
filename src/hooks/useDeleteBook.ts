import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteBook } from "../api/booksApi";
import { useBooksContext } from "../context/useBooksContext";

export const useDeleteBook = () => {
  const navigate = useNavigate();
  const { refetch } = useBooksContext();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this book?")) return;
    setIsDeleting(true);
    try {
      await deleteBook(id);
      navigate("/");
    } finally {
      refetch();
      setIsDeleting(false);
    }
  };

  return { handleDelete, isDeleting };
};
