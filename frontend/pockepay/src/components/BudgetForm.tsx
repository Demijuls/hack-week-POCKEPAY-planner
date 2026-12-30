import { useState, type SubmitEventHandler } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Budget } from "../types/types";
import { CURRENCIES } from "@/lib/currencies";
import { btnSecondary } from "@/lib/buttons";

export type BudgetFormValues = {
  name: string;
  description: string;
  plannedAmount?: number;
  currency: string;
};

type Props = {
  initial?: Pick<Budget, "name" | "description" | "plannedAmount" | "currency">;
  currencies?: string[]; // create: shows a dropdown
  lockedCurrency?: string; // edit: shows read-only text
  submitLabel: string;
  pendingLabel: string;
  isPending: boolean;
  error?: string;
  onSubmit: (values: BudgetFormValues) => void;
  onCancel: () => void;
};

const names = new Intl.DisplayNames(["en"], { type: "currency" });

export const BudgetForm = ({
  initial,
  // currencies,
  lockedCurrency,
  submitLabel,
  pendingLabel,
  isPending,
  error,
  onSubmit,
  onCancel,
}: Props) => {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [planned, setPlanned] = useState(
    initial?.plannedAmount?.toString() ?? "",
  );
  const [currency, setCurrency] = useState(initial?.currency ?? "EUR");

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      plannedAmount: planned === "" ? undefined : Number(planned),
      currency,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset
        disabled={isPending}
        className="m-0 min-w-0 space-y-5 border-0 p-0"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description (optional)</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="planned">Planned amount (optional)</Label>
          <Input
            id="planned"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            value={planned}
            onChange={(e) => setPlanned(e.target.value)}
            className="h-11"
          />
        </div>

        {lockedCurrency ? (
          <p className="text-sm">
            <span className="font-medium">Currency:</span> {lockedCurrency}
            <span className="text-muted-foreground">(can't be changed)</span>
          </p>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="h-11 w-full rounded-4xl border border-input bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c} · {names.of(c)}
                </option>
              ))}
            </select>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm font-medium text-sauce">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row-reverse">
          <Button type="submit" className="h-11 text-base">
            {isPending ? pendingLabel : submitLabel}
          </Button>
          <Button type="button" className={btnSecondary} onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </fieldset>
    </form>
  );
};
