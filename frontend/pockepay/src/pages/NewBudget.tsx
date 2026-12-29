import { useState, type SubmitEventHandler } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import { useCurrencies } from "../hooks/useCurrencies";

export const NewBudget = () => {
  const navigate = useNavigate();
  const { create } = useBudgetMutations();
  const currencies = useCurrencies();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [plannedAmount, setPlannedAmount] = useState("");
  const [currency, setCurrency] = useState("EUR");

  const handleCreate: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    create.mutate(
      {
        name: name.trim(),
        description: description.trim() === "" ? undefined : description.trim(),
        plannedAmount: plannedAmount === "" ? undefined : Number(plannedAmount),
        currency,
      },
      {
        onSuccess: (budget) =>
          navigate({
            to: "/budgets/$budgetId",
            params: { budgetId: budget.budgetId },
          }),
      },
    );
  };

  return (
    <>
      <Link to="/">← Cancel</Link>
      <h1>New budget</h1>

      <form onSubmit={handleCreate}>
        <fieldset disabled={create.isPending}>
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={100}
            />
          </label>
          <label>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            />
          </label>
          <label>
            Planned amount
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step={0.01}
              value={plannedAmount}
              onChange={(e) => setPlannedAmount(e.target.value)}
            />
          </label>
          <label>
            Currency
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {(currencies.data ?? ["EUR"]).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <button type="submit">
            {create.isPending ? "Creating..." : "Create budget"}
          </button>
        </fieldset>
        {create.isError && <p>Error: {create.error.message}</p>}
      </form>
    </>
  );
};
