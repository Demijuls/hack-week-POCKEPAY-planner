// import { useState, type SubmitEventHandler } from "react";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import type { Budget } from "../types/types";
import { BudgetForm } from "./BudgetForm";

type Props = { budget: Budget; onDone: () => void };

export const EditBudget = ({ budget, onDone }: Props) => {
  const { update } = useBudgetMutations();

  return (
    <div className="space-y-8">
      <h1 className="">Budget name: {budget.name}</h1>
      <BudgetForm
        initial={budget}
        lockedCurrency={budget.currency ?? "EUR"}
        submitLabel="Save changes"
        pendingLabel="Saving…"
        isPending={update.isPending}
        error={update.isError ? update.error.message : undefined}
        onCancel={onDone}
        onSubmit={(v) =>
          update.mutate(
            {
              id: budget.budgetId,
              data: {
                name: v.name,
                description: v.description,
                plannedAmount: v.plannedAmount,
              },
            },
            { onSuccess: onDone },
          )
        }
      />
    </div>
  );
};
