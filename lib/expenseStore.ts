import type { Expense } from "@/lib/types";
import { mockExpenses } from "@/lib/mockExpenses";

let expenses: Expense[] = [...mockExpenses].sort((a, b) =>
  a.date < b.date ? 1 : -1
);

export function listExpenses() {
  return expenses;
}

export function addExpense(expense: Expense) {
  expenses = [expense, ...expenses];
  return expense;
}

