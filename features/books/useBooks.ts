import { useEffect, useMemo, useState } from "react";
import { Book } from "./book-type";
import * as bookService from "./book-service";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const data = await bookService.getBooks();
    setBooks(data);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(b =>
      b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  }, [books, query]);

  async function addBook(title: string, author: string, stock: number) {
    await bookService.createBook({ title, author, stock });
    await refresh();
  }

  async function editBook(id: string, patch: Partial<Omit<Book, "id">>) {
    await bookService.updateBook(id, patch);
    await refresh();
  }

  async function removeBook(id: string) {
    await bookService.deleteBook(id);
    await refresh();
  }

  return {
    books: filtered,
    rawBooks: books,
    query,
    setQuery,
    loading,
    refresh,
    addBook,
    editBook,
    removeBook,
  };
}
