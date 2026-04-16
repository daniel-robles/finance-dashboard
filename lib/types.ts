export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Health"
  | "Shopping"
  | "Bills";

export type Expense = {
  id: string;
  category: ExpenseCategory;
  amount: number;
  date: string; // ISO yyyy-mm-dd for simplicity
  description: string;
};

