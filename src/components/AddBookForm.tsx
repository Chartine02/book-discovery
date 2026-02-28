import type { BookFormValues } from "../types/book";
import BookForm from "./BookForm";

interface AddBookFormProps {
  onSubmit: (data: BookFormValues) => void;
  isSubmitting?: boolean;
}

const AddBookForm = ({ onSubmit, isSubmitting }: AddBookFormProps) => (
  <BookForm
    onSubmit={onSubmit}
    submitLabel="Add Book"
    isSubmitting={isSubmitting}
  />
);

export default AddBookForm;
