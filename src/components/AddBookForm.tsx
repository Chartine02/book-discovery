import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBook } from "../api/booksApi";
import Form from "./Form";
import type { BookFormValues } from "../types/book";

const AddBookForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: BookFormValues) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await createBook({ ...data, readCount: 0 });
      navigate("/");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create book");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <Form
        onSubmit={handleSubmit}
        submitLabel="Add Book"
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default AddBookForm;
