import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useExpenseMutations } from "@/hooks/useExpenseMutations";
import { formatMoney } from "@/lib/format";
import { formatDate } from "@/lib/formateDate";
import type { Expense } from "../types/types";

const small = "h-10 rounded-full px-4 text-base font-semibold";

export const ExpenseCard = ({
  expense,
  currency,
}: {
  expense: Expense;
  currency: string;
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { del } = useExpenseMutations(expense.budgetId);

  return (
    <Card className="shadow-sm">
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="wrap-break-word text-lg font-bold">{expense.name}</p>
            <p className="text-sm text-muted-foreground">
              {formatDate(expense.paidOn)}
            </p>
          </div>
          <p className="shrink-0 text-xl font-bold tabular-nums">
            {formatMoney(expense.amount, currency)}
          </p>
        </div>

        <div className="-ml-4 flex gap-1">
          <Button
            variant="ghost"
            nativeButton={false}
            className={small}
            render={
              <Link
                to="/budgets/$budgetId/expenses/$expenseId/edit"
                params={{
                  budgetId: expense.budgetId,
                  expenseId: expense.expenseId,
                }}
              />
            }
          >
            Edit
          </Button>
          <Button
            type="button"
            variant="ghost"
            className={`${small} text-sauce hover:bg-ketchup/10 hover:text-sauce`}
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </Button>
        </div>
      </CardContent>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this expense?</AlertDialogTitle>
            <AlertDialogDescription>
              “{expense.name}” will be removed for everyone in the budget. This
              can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() =>
                del.mutate(expense.expenseId, {
                  onSuccess: () => toast.success("Expense deleted"),
                  onError: (err) => toast.error(err.message),
                })
              }
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};
