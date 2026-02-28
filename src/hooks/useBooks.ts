import { useState, useEffect, useCallback } from "react";
import * as booksApi from "../api/booksApi";
import type { Book, BooksFilters } from "../types/book";

export const useBooksApi = (filters: BooksFilters = {}) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBooks(await booksApi.fetchBooks(filters));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch books");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.genre, filters.timeFilter, filters.search, filters.sort, filters.order, filters.minRating]);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const createBook = useCallback(async (bookData: Omit<Book, "id" | "createdAt">) => {
    const newBook = await booksApi.createBook(bookData);
    setBooks((prev) => [...prev, newBook]);
    return newBook;
  }, []);

  const updateBook = useCallback(async (id: string, updates: Partial<Book>) => {
    const updated = await booksApi.updateBook(id, updates);
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
  }, []);

  const deleteBook = useCallback(async (id: string) => {
    await booksApi.deleteBook(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const getBook = useCallback(
    (id: string) => books.find((b) => b.id === id),
    [books],
  );

  return { books, loading, error, refetch: fetchBooks, getBook, createBook, updateBook, deleteBook };
};
