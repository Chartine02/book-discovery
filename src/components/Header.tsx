import { Link } from "react-router-dom";
import { IconButton, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Button from "./ui/Button";
import { Routes } from "../routes/router";
import { useAuth } from "../context/useAuth";

const Header = () => {
  const { username, logout } = useAuth();

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      <Link
        to="/"
        className="font-bold text-lg sm:text-xl text-secondary hover:opacity-80 shrink-0"
      >
        BookDiscovery
      </Link>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <form className="order-last sm:order-0 w-full sm:w-auto sm:min-w-[140px] sm:max-w-[220px] border border-tertiary rounded-lg flex items-center">
          <InputBase
            sx={{ ml: 1, flex: 1, minWidth: 0 }}
            placeholder="Search books"
            inputProps={{
              "aria-label": "Search books by title, author, or description",
            }}
          />
          <IconButton
            type="submit"
            sx={{ p: "8px" }}
            aria-label="Search"
            size="small"
          >
            <SearchIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </form>
        <span className="flex items-center border border-tertiary justify-center rounded-lg p-2 shrink-0">
          <FavoriteBorderIcon sx={{ color: "black", fontSize: 22 }} />
        </span>
        {username ? (
          <>
            {/* <span className="text-sm text-secondary hidden sm:inline">{username}</span> */}
            <Link to={Routes.CREATE_BOOK}>
              <Button text="Add a book" />
            </Link>
            <Button text="Logout" onClick={logout} />
          </>
        ) : (
          <Link to={Routes.LOGIN}>
            <Button text="Login" />
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
