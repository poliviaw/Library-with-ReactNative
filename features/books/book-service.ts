import { STORAGE_KEYS } from "@/storage/keys";
import { loadJSON, saveJSON } from "@/storage/asyncStorage";
import { Book } from "./book-type";

const seedBooks: Book[] = [
  { id: "B-1", title: "Clean Code", author: "Robert C. Martin", stock: 3, createdAt: Date.now() - 50000 },
  { id: "B-2", title: "The Pragmatic Programmer", author: "Hunt & Thomas", stock: 2, createdAt: Date.now() - 40000 },
];

export async function getBooks(): Promise<Book[]> {
  return loadJSON<Book[]>(STORAGE_KEYS.BOOKS, seedBooks);
}

export async function saveBooks(books: Book[]): Promise<void> {
  await saveJSON(STORAGE_KEYS.BOOKS, books);
}

export async function createBook(input: Omit<Book, "id" | "createdAt">): Promise<Book> {
  const books = await getBooks();
  const newBook: Book = {
    id: `B-${Date.now()}`,
    createdAt: Date.now(),
    ...input,
  };
  const next = [newBook, ...books];
  await saveBooks(next);
  return newBook;
}

export async function updateBook(id: string, patch: Partial<Omit<Book, "id">>): Promise<Book | null> {
  const books = await getBooks();
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return null;
  const updated: Book = { ...books[idx], ...patch };
  books[idx] = updated;
  await saveBooks(books);
  return updated;
}

export async function deleteBook(id: string): Promise<void> {
  const books = await getBooks();
  const next = books.filter(b => b.id !== id);
  await saveBooks(next);
}

export async function changeStock(bookId: string, delta: number): Promise<Book | null> {
  const books = await getBooks();
  const idx = books.findIndex(b => b.id === bookId);
  if (idx === -1) return null;
  const current = books[idx];
  const nextStock = current.stock + delta;
  if (nextStock < 0) return null;
  const updated: Book = { ...current, stock: nextStock };
  books[idx] = updated;
  await saveBooks(books);
  return updated;
}
