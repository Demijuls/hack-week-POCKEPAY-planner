import { useState, type SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { btnPrimary, btnSecondary } from "@/lib/buttons";
import type { Expense, CreateExpenseRequest } from "@/types/types";

const selectField =
  "h-11 w-full rounded-4xl border border-input bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

type Props = {
  memberIds: string[];
  currentUserId: string;
  currency: string;
  isPending: boolean;
  error?: string;
  initial?: Expense;
  submitLabel?: string;
  pendingLabel?: string;
  onSubmit: (values: CreateExpenseRequest) => void;
  onCancel: () => void;
};

export const ExpenseForm = ({
  memberIds,
  currentUserId,
  currency,
  isPending,
  error,
  initial,
  submitLabel = "Add expense",
  pendingLabel = "Adding…",
  onSubmit,
  onCancel,
}: Props) => {
  const [name, setName] = useState(initial?.name ?? "");
  const [amount, setAmount] = useState(initial ? String(initial.amount) : "");
  const [paidOn, setPaidOn] = useState(
    () =>
      initial?.paidOn.slice(0, 10) ?? new Date().toLocaleDateString("en-CA"),
  ); // YYYY-MM-DD
  const [payer, setPayer] = useState(initial?.clerkIdPayer ?? currentUserId);
  const [splitWith, setSplitWith] = useState<string[]>(
    initial ? initial.shares.map((s) => s.clerkId) : memberIds,
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [custom, setCustom] = useState(false);
  const [owed, setOwed] = useState<Record<string, string>>({});

  const parse = (v: string) => Number(v.replace(",", ".")) || 0;
  const total = parse(amount);
  const assigned = splitWith.reduce(
    (sum, id) => sum + parse(owed[id] ?? ""),
    0,
  );
  const remaining = Math.round((total - assigned) * 100) / 100;

  // members have no display names yet, only Clerk ids
  const memberLabel = (id: string, index: number) =>
    id === currentUserId ? "You" : `Member ${index + 1}`;

  const toggle = (id: string) =>
    setSplitWith((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = Number(amount.replace(",", "."));

    if (!name.trim()) {
      setFormError("Name is required");
      return;
    }
    if (!Number.isFinite(value) || value <= 0) {
      setFormError("Enter an amount greater than 0");
      return;
    }
    if (splitWith.length === 0) {
      setFormError("Pick at least one person to split with");
      if (custom && remaining !== 0) {
        setFormError("Custom amounts must add up to the total");
        return;
      }
      return;
    }

    setFormError(null);
    onSubmit({
      name: name.trim(),
      amount: value,
      paidOn,
      clerkIdPayer: payer,
      expenseShares: splitWith.map((clerkId) => ({
        clerkId,
        ...(custom ? { owedAmount: parse(owed[clerkId] ?? "") } : {}),
      })),
    });
  };

  const shownError = formError ?? error;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          className="h-11"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount ({currency})</Label>
        <Input
          id="amount"
          className="h-11"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="paidOn">Date</Label>
        <Input
          id="paidOn"
          type="date"
          className="h-11"
          value={paidOn}
          onChange={(e) => setPaidOn(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="payer">Paid by</Label>
        <select
          id="payer"
          className={selectField}
          value={payer}
          onChange={(e) => setPayer(e.target.value)}
        >
          {memberIds.map((id, i) => (
            <option key={id} value={id}>
              {memberLabel(id, i)}
            </option>
          ))}
        </select>
      </div>

      <fieldset
        disabled={isPending}
        className="m-0 min-w-0 space-y-5 border-0 p-0"
      >
        <legend className="text-sm font-medium">Split between</legend>
        {memberIds.map((id, i) => (
          <label
            key={id}
            className="flex min-h-11 items-center gap-3 text-base"
          >
            <input
              type="checkbox"
              className="size-5 accent-primary"
              checked={splitWith.includes(id)}
              onChange={() => toggle(id)}
            />
            {memberLabel(id, i)}
          </label>
        ))}
      </fieldset>

      <label className="flex items-center gap-2 text-base">
        <input
          type="checkbox"
          className="accent-primary"
          checked={custom}
          onChange={(e) => setCustom(e.target.checked)}
        />
        Custom amounts
      </label>

      {custom &&
        splitWith.map((id) => (
          <div key={id} className="flex items-center gap-3">
            <span className="flex-1">
              {id === currentUserId
                ? "You"
                : `Member ${memberIds.indexOf(id) + 1}`}
            </span>
            <Input
              className="h-11 w-32"
              inputMode="decimal"
              aria-label={`Amount for ${id}`}
              value={owed[id] ?? ""}
              onChange={(e) => setOwed({ ...owed, [id]: e.target.value })}
            />
          </div>
        ))}

      {custom && (
        <p
          className={
            remaining === 0 ? "text-sm" : "text-sm font-medium text-sauce"
          }
        >
          {remaining === 0 ? "All assigned" : `Left to assign: ${remaining}`}
        </p>
      )}

      {shownError && (
        <p role="alert" className="text-sm font-medium text-sauce">
          {shownError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row-reverse">
        <Button type="submit" className={btnPrimary}>
          {isPending ? pendingLabel : submitLabel}
        </Button>
        <Button type="button" className={btnSecondary} onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
