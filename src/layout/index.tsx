import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  return (
    <div>
      <Header />
      <hr className="w-full mt-4 h-0.5 border-tertiary" />
      <h2 className="py-4 text-2xl sm:text-4xl lg:text-5xl font-bold text-start"></h2>
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
