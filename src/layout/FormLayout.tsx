import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { BooksProvider } from "../context/BooksContext";

const FormLayout = () => (
  <BooksProvider>
    <Header />
    <hr className="w-full my-4 h-0.5 border-tertiary" />
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Outlet />
    </div>
  </BooksProvider>
);

export default FormLayout;
