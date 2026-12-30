import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/formateDate";
import { formatMoney } from "@/lib/format";
import type { Expense } from "@/types/types";

export const ExpenseCard = ({
  expense,
  currency,
}: {
  expense: Expense;
  currency: string;
}) => (
  <Card className="shadow-sm">
    <CardContent className="flex items-start justify-between gap-4 p-5">
      <div className="min-w-0">
        <p className="wrap-break-word text-lg font-bold">{expense.name}</p>
        <p className="text-sm text-muted-foreground">
          {formatDate(expense.paidOn)}
        </p>
      </div>
      <p className="shrink-0 text-xl font-bold tabular-nums">
        {formatMoney(expense.amount, currency)}
      </p>
    </CardContent>
  </Card>
);
