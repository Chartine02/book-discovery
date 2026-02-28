import { useContext } from "react";
import { BooksContext } from "./BooksContext";

export const useBooksContext = () => {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error("useBooksContext must be used inside <BooksProvider>");
  return ctx;
};
