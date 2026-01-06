import { STORAGE_KEYS } from "@/storage/keys";
import { loadJSON, saveJSON } from "@/storage/asyncStorage";
import { Loan } from "./loan-type";
import { changeStock, getBooks } from "../books/book-service";
import { getMembers } from "../members/member-service";

export async function getLoans(): Promise<Loan[]> {
  return loadJSON<Loan[]>(STORAGE_KEYS.LOANS, []);
}

export async function saveLoans(loans: Loan[]): Promise<void> {
  await saveJSON(STORAGE_KEYS.LOANS, loans);
}

export async function borrowBook(bookId: string, memberId: string): Promise<{ ok: boolean; message?: string }> {
  // validate book & member exist
  const [books, members, loans] = await Promise.all([getBooks(), getMembers(), getLoans()]);
  const book = books.find(b => b.id === bookId);
  const member = members.find(m => m.id === memberId);
  if (!book) return { ok: false, message: "Buku tidak ditemukan." };
  if (!member) return { ok: false, message: "Member tidak ditemukan." };
  if (book.stock <= 0) return { ok: false, message: "Stok buku habis." };

  // optional rule: same member cannot borrow same book twice without returning
  const stillBorrowed = loans.some(l => l.bookId === bookId && l.memberId === memberId && l.status === "BORROWED");
  if (stillBorrowed) return { ok: false, message: "Buku ini masih dipinjam oleh member tersebut." };

  const stockUpdated = await changeStock(bookId, -1);
  if (!stockUpdated) return { ok: false, message: "Gagal mengurangi stok." };

  const newLoan: Loan = {
    id: `L-${Date.now()}`,
    bookId,
    memberId,
    loanDate: Date.now(),
    status: "BORROWED",
    createdAt: Date.now(),
  };

  const next = [newLoan, ...loans];
  await saveLoans(next);
  return { ok: true };
}

export async function returnBook(loanId: string): Promise<{ ok: boolean; message?: string }> {
  const loans = await getLoans();
  const idx = loans.findIndex(l => l.id === loanId);
  if (idx === -1) return { ok: false, message: "Data peminjaman tidak ditemukan." };

  const loan = loans[idx];
  if (loan.status === "RETURNED") return { ok: false, message: "Peminjaman ini sudah dikembalikan." };

  const stockUpdated = await changeStock(loan.bookId, +1);
  if (!stockUpdated) return { ok: false, message: "Gagal menambah stok." };

  const updated: Loan = { ...loan, status: "RETURNED", returnDate: Date.now() };
  loans[idx] = updated;
  await saveLoans(loans);
  return { ok: true };
}

export async function deleteLoan(loanId: string): Promise<void> {
  const loans = await getLoans();
  const next = loans.filter(l => l.id !== loanId);
  await saveLoans(next);
}
