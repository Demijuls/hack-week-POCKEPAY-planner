import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useBudgets } from "@/hooks/useBudgets";
import { ExpenseList } from "@/components/ExpenseList";
import { FilterToggle } from "@/components/FilterToggle";
import { ownerFilterOptions, type OwnerFilter } from "@/lib/filters";

export const ExpensesPage = () => {
  const { data: budgets, isPending, isError, error } = useBudgets();
  const [filter, setFilter] = useState<OwnerFilter>("all");

  if (isPending) return <p role="status">Loading…</p>;
  if (isError)
    return (
      <p role="alert" className="text-sauce">
        Error: {error.message}
      </p>
    );

  return (
    <div className="space-y-8">
      <h1>Expenses</h1>
      {budgets.length === 0 ? (
        <p className="text-muted-foreground">
          Create a budget first to add expenses
        </p>
      ) : (
        <>
          <FilterToggle
            label="Filter expenses"
            value={filter}
            onChange={setFilter}
            options={ownerFilterOptions}
          />
          {budgets.map((b) => (
            <section key={b.budgetId} className="space-y-4">
              <h2 className="text-2xl font-bold">
                <Link to="/budgets/$budgetId" params={{ budgetId: b.budgetId }}>
                  {b.name}
                </Link>
              </h2>
              <ExpenseList
                budgetId={b.budgetId}
                currency={b.currency}
                filter={filter}
              />
            </section>
          ))}
        </>
      )}
    </div>
  );
};
