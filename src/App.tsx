import { RouterProvider } from "react-router-dom";
import router from "./routes/router";
import "./App.css";

const Home = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default Home;
