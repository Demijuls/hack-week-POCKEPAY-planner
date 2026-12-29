import { useBudgets } from "@/hooks/useBudgets";
import { BudgetCard } from "./BudgetCard";

export const BudgetList = () => {
  const { data: budgets, isPending, isError, error } = useBudgets();

  if (isPending) return <p role="status">Loading…</p>;
  if (isError)
    return (
      <p role="alert" className="text-sauce">
        Error: {error.message}
      </p>
    );
  if (budgets.length === 0) {
    return (
      <p className="rounded-xl border border-dashed p-6 text-center text-muted-foreground">
        Create your first budget to see it here
      </p>
    );
  }
  return (
    <ul className="space-y-3">
      {budgets.map((b) => (
        <li key={b.budgetId}>
          <BudgetCard budget={b} />
        </li>
      ))}
    </ul>
  );
};
