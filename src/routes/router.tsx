import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout";
import BookListing from "../components/BookListing";
import BookDetail from "../pages/BookDetail";

const Routes = {
  HOME: "/",
  CREATE_BOOK: '/create-book'
};

const router = createBrowserRouter([
  {
    path: Routes.HOME,
    element: <Layout />,
    children: [
      { index: true, element: <BookListing /> },
      { path: "/:id", element: <BookDetail /> },
    ],
  },
]);

export default router;
