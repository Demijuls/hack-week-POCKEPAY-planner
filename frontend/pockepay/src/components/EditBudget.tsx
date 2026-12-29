// import { useState, type SubmitEventHandler } from "react";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import type { Budget } from "../types/types";
import { BudgetForm } from "./BudgetForm";

type Props = { budget: Budget; onDone: () => void };

export const EditBudget = ({ budget, onDone }: Props) => {
  const { update } = useBudgetMutations();
  // const [name, setName] = useState(budget.name);
  // const [description, setDescription] = useState(budget.description ?? "");
  // const [plannedAmount, setPlannedAmount] = useState(
  //   budget.plannedAmount?.toString() ?? "",
  // );
  // const [curr, setCurr] = useState(budget.currency ?? "");

  // const handleEdit: SubmitEventHandler<HTMLFormElement> = async (e) => {
  //   e.preventDefault();
  //   update.mutate(
  //     {
  //       id: budget.budgetId,
  //       data: {
  //         name,
  //         description,
  //         plannedAmount:
  //           plannedAmount === "" ? undefined : Number(plannedAmount),
  //         currency: curr === "" ? undefined : curr.toUpperCase(),
  //       },
  //     },
  //     { onSuccess: onDone },
  //   );
  //};

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Budget name: {budget.name}</h1>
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
      {/* <form onSubmit={handleEdit}>
        <fieldset>
          <fieldset>
            <label>
              Name:
              <input
                id="budgetName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={200}
              />
            </label>
          </fieldset>
          <fieldset>
            <label>
              Description:
              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={500}
              />
            </label>
          </fieldset>
          <fieldset>
            <label>
              Plan:
              <input
                id="plannedAmount"
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                value={plannedAmount}
                onChange={(event) => setPlannedAmount(event.target.value)}
              />
            </label>
          </fieldset>
          <fieldset>
            <label>
              Currency:
              <input
                value={curr}
                id="currency"
                onChange={(event) => setCurr(event.target.value)}
                maxLength={3}
              />
            </label>
          </fieldset>
          <button type="submit" disabled={update.isPending}>
            {update.isPending ? "Saving..." : "Save changes"}
          </button>
          <button type="button" onClick={onDone}>
            Cancel
          </button>
        </fieldset>
        {update.isError && <p>{update.error.message}</p>}
      </form> */}
    </div>
  );
};
