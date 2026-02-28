import { apiFetch } from "./client";
import type { Book, BooksFilters } from "../types/book";

const buildQueryString = (filters: BooksFilters): string => {
  const raw: Record<string, string | undefined> = {
    genre: filters.genre,
    timeFilter: filters.timeFilter !== "all" ? filters.timeFilter : undefined,
    search: filters.search,
    sort: filters.sort,
    order: filters.order,
    minRating:
      filters.minRating && filters.minRating > 0
        ? String(filters.minRating)
        : undefined,
  };

  const params = new URLSearchParams(
    Object.entries(raw).filter((e): e is [string, string] => Boolean(e[1])),
  );
  const qs = params.toString();
  return qs ? `?${qs}` : "";
};

const parseApiError = async (
  res: Response,
  fallback: string,
): Promise<never> => {
  const body = (await res.json().catch(() => ({}))) as { message?: string };
  throw new Error(body.message ?? fallback);
};

export const fetchBooks = async (filters: BooksFilters): Promise<Book[]> => {
  const res = await apiFetch(`/books${buildQueryString(filters)}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const createBook = async (
  bookData: Omit<Book, "id" | "createdAt">,
): Promise<Book> => {
  const res = await apiFetch("/books", {
    method: "POST",
    body: JSON.stringify(bookData),
  });
  if (!res.ok) await parseApiError(res, "Failed to create book");
  return res.json();
};

export const updateBook = async (
  id: string,
  updates: Partial<Book>,
): Promise<Book> => {
  const res = await apiFetch(`/books/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });
  if (!res.ok) await parseApiError(res, "Failed to update book");
  return res.json();
};

export const deleteBook = async (id: string): Promise<void> => {
  const res = await apiFetch(`/books/${id}`, { method: "DELETE" });
  if (!res.ok) await parseApiError(res, "Failed to delete book");
};
