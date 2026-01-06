export type LoanStatus = "BORROWED" | "RETURNED";

export type Loan = {
  id: string;
  bookId: string;
  memberId: string;
  loanDate: number;     // timestamp
  returnDate?: number;  // timestamp
  status: LoanStatus;
  createdAt: number;
};
