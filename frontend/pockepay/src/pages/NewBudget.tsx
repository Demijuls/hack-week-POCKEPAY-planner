// import { useState, type SubmitEventHandler } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import { BudgetForm } from "@/components/BudgetForm";
// import { Currency } from "lucide-react";

export const NewBudget = () => {
  const navigate = useNavigate();
  const { create } = useBudgetMutations();

  return (
    <div className="space-y-8">
      <Link to="/">← Cancel</Link>
      <h1 className="">New budget</h1>
      <BudgetForm
        currencies={[]}
        submitLabel="Create budget"
        pendingLabel="Creating…"
        isPending={create.isPending}
        error={create.isError ? create.error.message : undefined}
        onCancel={() => navigate({ to: "/" })}
        onSubmit={(e) =>
          create.mutate(
            {
              name: e.name,
              description: e.description || undefined,
              plannedAmount: e.plannedAmount,
              currency: e.currency,
            },
            {
              onSuccess: (budget) =>
                navigate({
                  to: "/budgets/$budgetId",
                  params: { budgetId: budget.budgetId },
                }),
            },
          )
        }
      />
    </div>
  );
};
