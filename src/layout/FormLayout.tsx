import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const FormLayout = () => (
  <div>
    <Header />
    <hr className="w-full my-4 h-0.5 border-tertiary" />
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Outlet />
    </div>
  </div>
);

export default FormLayout;
