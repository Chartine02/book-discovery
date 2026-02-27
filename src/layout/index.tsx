import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  return (
    <div>
      <Header />
      <hr className="w-full my-4 h-0.5 border-tertiary" />
      <div className="flex flex-col my-3 lg:flex-row gap-4 lg:gap-6">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
