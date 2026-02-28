import type { Book, BookFormValues } from "../types/book";
import BookForm from "./BookForm";

interface EditBookFormProps {
  book: Book;
  onSubmit: (data: BookFormValues) => void;
  isSubmitting?: boolean;
}

const EditBookForm = ({ book, onSubmit, isSubmitting }: EditBookFormProps) => {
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

  return (
    <BookForm
      defaultValues={defaultValues}
      onSubmit={onSubmit}
      submitLabel="Save Changes"
      isSubmitting={isSubmitting}
    />
  );
};

export default EditBookForm;
