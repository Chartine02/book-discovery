import { createContext, useState } from "react";
import { useBooksApi } from "../hooks/useBooks";
import type { Book, BooksFilters } from "../types/book";

interface BooksContextValue {
  books: Book[];
  loading: boolean;
  error: string | null;
  filters: BooksFilters;
  setFilter: <K extends keyof BooksFilters>(key: K, value: BooksFilters[K]) => void;
  clearFilters: () => void;
  refetch: () => void;
}

const BooksContext = createContext<BooksContextValue | null>(null);

export const BooksProvider = ({ children }: { children: React.ReactNode }) => {
  const [filters, setFilters] = useState<BooksFilters>({});

  const setFilter = <K extends keyof BooksFilters>(
    key: K,
    value: BooksFilters[K],
  ) => setFilters((prev) => ({ ...prev, [key]: value }));

  const clearFilters = () => setFilters({});

  const { books, loading, error, refetch } = useBooksApi(filters);

  return (
    <BooksContext.Provider
      value={{ books, loading, error, filters, setFilter, clearFilters, refetch }}
    >
      {children}
    </BooksContext.Provider>
  );
};

export { BooksContext };
