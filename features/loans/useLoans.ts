import { useEffect, useMemo, useState } from "react";
import { Loan } from "./loan-type";
import * as loanService from "./loan-service";
import { getBooks } from "../books/book-service";
import { getMembers } from "../members/member-service";
import { Book } from "../books/book-type";
import { Member } from "../members/member-type";

export function useLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const [l, b, m] = await Promise.all([loanService.getLoans(), getBooks(), getMembers()]);
    setLoans(l);
    setBooks(b);
    setMembers(m);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  const borrowed = useMemo(() => loans.filter(l => l.status === "BORROWED"), [loans]);
  const returned = useMemo(() => loans.filter(l => l.status === "RETURNED"), [loans]);

  function getBookName(bookId: string) {
    return books.find(b => b.id === bookId)?.title ?? "Unknown Book";
  }

  function getMemberName(memberId: string) {
    return members.find(m => m.id === memberId)?.name ?? "Unknown Member";
  }

  async function borrow(bookId: string, memberId: string) {
    const res = await loanService.borrowBook(bookId, memberId);
    await refresh();
    return res;
  }

  async function returnLoan(loanId: string) {
    const res = await loanService.returnBook(loanId);
    await refresh();
    return res;
  }

  return {
    loans,
    borrowed,
    returned,
    books,
    members,
    loading,
    refresh,
    getBookName,
    getMemberName,
    borrow,
    returnLoan,
  };
}
