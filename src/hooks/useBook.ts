import { useState, useEffect, useCallback } from "react";
import type { Book } from "../types/book";
import { apiFetch } from "../api/client";

export const useBook = (id: string | undefined) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState<string | null>(null);

  const fetchBook = useCallback(async (bookId: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch(`/books/${bookId}`);
      if (!res.ok) {
        if (res.status === 404) {
          setBook(null);
          return;
        }
        throw new Error(await res.text());
      }
      const data = await res.json();
      setBook({ ...data, id: data.id ?? data._id });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch book");
      setBook(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) fetchBook(id);
    else {
      setBook(null);
      setLoading(false);
    }
  }, [id, fetchBook]);

  return { book, loading, error };
};
