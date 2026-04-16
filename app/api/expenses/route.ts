import { NextResponse } from "next/server";
import { addExpense, listExpenses } from "@/lib/expenseStore";
import type { Expense, ExpenseCategory } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ expenses: listExpenses() });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Expense>;

  const category = body.category as ExpenseCategory | undefined;
  const amount = typeof body.amount === "number" ? body.amount : undefined;
  const date = typeof body.date === "string" ? body.date : undefined;
  const description =
    typeof body.description === "string" ? body.description : undefined;

  if (!category || !amount || !date || !description) {
    return NextResponse.json(
      { error: "Invalid expense payload." },
      { status: 400 }
    );
  }

  const expense: Expense = {
    id: crypto.randomUUID(),
    category,
    amount,
    date,
    description
  };

  addExpense(expense);
  return NextResponse.json({ expense }, { status: 201 });
}

