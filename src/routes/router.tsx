import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout";
import FormLayout from "../layout/FormLayout";
import BookListing from "../components/BookListing";
import BookDetail from "../pages/BookDetail";
import AddBook from "../pages/AddBook";
import EditBook from "../pages/EditBook";

export const Routes = {
  HOME: "/",
  BOOK_DETAIL: "/book/:id",
  CREATE_BOOK: "/create-book",
  EDIT_BOOK: "/edit-book/:id",
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: Routes.HOME, element: <BookListing /> },
      { path: Routes.BOOK_DETAIL, element: <BookDetail /> },
    ],
  },
  {
    element: <FormLayout />,
    children: [
      { path: Routes.CREATE_BOOK, element: <AddBook /> },
      { path: Routes.EDIT_BOOK, element: <EditBook /> },
    ],
  },
]);

export default router;
