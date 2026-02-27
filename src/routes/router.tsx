import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout";
import BookListing from "../components/BookListing";

const Routes = {
  HOME: "/",
};

const router = createBrowserRouter([
  {
    path: Routes.HOME,
    element: <Layout />,
    children: [{ index: true, element: <BookListing /> }],
  },
]);

export default router;
