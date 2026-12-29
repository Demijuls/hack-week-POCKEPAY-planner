import { useBudgets } from "@/hooks/useBudgets";
import { BudgetCard } from "./BudgetCard";
import { FilterToggle } from "./FilterToggle";
import { useAuth } from "@clerk/react";
import { useState } from "react";

export const BudgetList = () => {
  const { data: budgets, isPending, isError, error } = useBudgets();
  const { userId } = useAuth();
  const [filter, setFilter] = useState<"all" | "mine">("all");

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

  const visible =
    filter === "mine" ? budgets.filter((b) => b.ownerId === userId) : budgets;

  return (
    <>
      <FilterToggle
        label="Filter budgets"
        value={filter}
        onChange={setFilter}
        options={[
          { value: "all", label: "All" },
          { value: "mine", label: "Mine" },
        ]}
      />
      {visible.length === 0 ? (
        <p className="py-6 text-center text-muted-foreground">
          You don't own any budgets yet
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((b) => (
            <li key={b.budgetId}>
              <BudgetCard budget={b} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
