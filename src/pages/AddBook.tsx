import { useNavigate } from "react-router-dom";
import AddBookForm from "../components/AddBookForm";
import type { BookFormValues } from "../types/book";

const AddBook = () => {
  const navigate = useNavigate();

  const handleSubmit = (data: BookFormValues) => {
    console.log("New book:", data);
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-primary mb-6">Add a New Book</h1>
      <AddBookForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddBook;
