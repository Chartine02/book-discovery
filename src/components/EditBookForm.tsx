import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateBook } from "../api/booksApi";
import { Routes } from "../routes/router";
import Form from "./Form";
import type { Book, BookFormValues } from "../types/book";

interface EditBookFormProps {
  book: Book;
}

const EditBookForm = ({ book }: EditBookFormProps) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const defaultValues: BookFormValues = {
    title: book.title,
    author: book.author,
    coverUrl: book.coverUrl,
    genre: book.genre,
    publishedAt: book.publishedAt,
    rating: book.rating,
    reviewCount: book.reviewCount,
    description: book.description,
  };

  const handleSubmit = async (data: BookFormValues) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await updateBook(book.id, data);
      navigate(Routes.BOOK_DETAIL.replace(":id", book.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update book");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <Form
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default EditBookForm;
