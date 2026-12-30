import { useAuth } from "@clerk/react";
import { useBudgetExpenses } from "@/hooks/useBudgetExpenses";
import type { OwnerFilter } from "@/lib/filters";
import { ExpenseCard } from "./ExpenseCard";

type Props = { budgetId: string; currency: string; filter: OwnerFilter };

export const ExpenseList = ({ budgetId, currency, filter }: Props) => {
  const { userId } = useAuth();
  const {
    data: expenses,
    isPending,
    isError,
    error,
  } = useBudgetExpenses(budgetId);

  if (isPending) return <p role="status">Loading…</p>;
  if (isError)
    return (
      <p role="alert" className="text-sauce">
        Error: {error.message}
      </p>
    );

  const visible =
    filter === "mine"
      ? expenses.filter((e) => e.shares.some((s) => s.clerkId === userId))
      : expenses;

  if (visible.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed p-6 text-center text-muted-foreground">
        {filter === "mine" ? "No expenses involving you" : "No expenses yet"}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {visible.map((e) => (
        <li key={e.expenseId}>
          <ExpenseCard expense={e} currency={currency} />
        </li>
      ))}
    </ul>
  );
};
