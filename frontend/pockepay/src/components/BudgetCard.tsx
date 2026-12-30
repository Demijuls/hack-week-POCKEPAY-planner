import { Link } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/format";
import type { Budget } from "../types/types";

export const BudgetCard = ({ budget }: { budget: Budget }) => {
  const cur = budget.currency ?? "EUR";
  const planned = budget.plannedAmount ?? 0;
  const hasPlan = planned > 0;
  const over = hasPlan && budget.spentAmount > planned;
  const pct = hasPlan
    ? Math.min(100, Math.round((budget.spentAmount / planned) * 100))
    : 0;

  return (
    <Link
      to="/budgets/$budgetId"
      params={{ budgetId: budget.budgetId }}
      className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Card className="transition-colors shadow-sm hover:bg-muted">
        <CardContent className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold">{budget.name}</h3>
            <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
              <Users aria-hidden className="size-4" />
              <span className="sr-only">Members:</span>
              {budget.members.length}
            </span>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Total spent</p>
            <p className="text-2xl font-bold tabular-nums">
              {formatMoney(budget.spentAmount, cur)}
              {hasPlan && (
                <span className="text-base font-medium text-muted-foreground">
                  of {formatMoney(planned, cur)}
                </span>
              )}
            </p>
          </div>

          {hasPlan && (
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-label="Share of planned amount spent"
              className="h-2 overflow-hidden rounded-full bg-card-foreground"
            >
              <div
                className={cn("h-full", over ? "bg-ketchup" : "bg-bun")}
                style={{ width: `${pct}%` }}
              />
            </div>
          )}
          {over && (
            <p className="text-sm font-medium text-sauce">
              Over budget by {formatMoney(budget.spentAmount - planned, cur)}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};
