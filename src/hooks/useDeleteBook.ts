import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteBook } from "../api/booksApi";

export const useDeleteBook = () => {
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this book?")) return;
    setIsDeleting(true);
    try {
      await deleteBook(id);
      navigate("/");
    } finally {
      setIsDeleting(false);
    }
  };

  return { handleDelete, isDeleting };
};
