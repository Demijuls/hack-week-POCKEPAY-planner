import { useState, type SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { btnPrimary } from "@/lib/buttons";
import type { CreateExpenseRequest } from "@/types/types";

const field = "h-11 rounded-full border-input bg-field px-5 text-base";
const selectField =
  "h-11 w-full rounded-full border border-input bg-field px-5 text-base";

type Props = {
  memberIds: string[];
  currentUserId: string;
  currency: string;
  isPending: boolean;
  error?: string;
  onSubmit: (values: CreateExpenseRequest) => void;
  onCancel: () => void;
};

export const ExpenseForm = ({
  memberIds,
  currentUserId,
  currency,
  isPending,
  error,
  onSubmit,
  onCancel,
}: Props) => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [paidOn, setPaidOn] = useState(() =>
    new Date().toLocaleDateString("en-CA"),
  ); // YYYY-MM-DD, local time
  const [payer, setPayer] = useState(currentUserId);
  const [splitWith, setSplitWith] = useState<string[]>(memberIds);
  const [formError, setFormError] = useState<string | null>(null);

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
      return;
    }

    setFormError(null);
    onSubmit({
      name: name.trim(),
      amount: value,
      paidOn,
      clerkIdPayer: payer,
      expenseShares: splitWith.map((clerkId) => ({ clerkId })),
    });
  };

  const shownError = formError ?? error;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          className={field}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount ({currency})</Label>
        <Input
          id="amount"
          className={field}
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
          className={field}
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

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Split between</legend>
        {memberIds.map((id, i) => (
          <label
            key={id}
            className="flex min-h-11 items-center gap-3 text-base"
          >
            <input
              type="checkbox"
              className="size-5 accent-foreground"
              checked={splitWith.includes(id)}
              onChange={() => toggle(id)}
            />
            {memberLabel(id, i)}
          </label>
        ))}
      </fieldset>

      {shownError && (
        <p role="alert" className="text-sm text-sauce">
          {shownError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={isPending} className={btnPrimary}>
          {isPending ? "Adding…" : "Add expense"}
        </Button>
        <Button
          type="button"
          onClick={onCancel}
          className={`${btnPrimary} border-0 bg-ketchup/15 text-sauce hover:bg-ketchup/25 hover:text-sauce`}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};
