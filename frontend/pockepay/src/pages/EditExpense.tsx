import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { useAuth } from "@clerk/react";
import { toast } from "sonner";
import { useBudget } from "@/hooks/useBudget";
import { useBudgetExpenses } from "@/hooks/useBudgetExpenses";
import { useExpenseMutations } from "@/hooks/useExpenseMutations";
import { ExpenseForm } from "@/components/ExpenseForm";

export const EditExpense = () => {
  const { budgetId, expenseId } = useParams({
    from: "/budgets/$budgetId/expenses/$expenseId/edit",
  });
  const { userId } = useAuth();
  const navigate = useNavigate();
  const budgetQuery = useBudget(budgetId);
  const expensesQuery = useBudgetExpenses(budgetId);
  const { update } = useExpenseMutations(budgetId);

  if (budgetQuery.isPending || expensesQuery.isPending || !userId)
    return <p role="status">Loading…</p>;
  if (budgetQuery.isError || expensesQuery.isError)
    return (
      <p role="alert" className="text-sauce">
        Something went wrong loading this expense
      </p>
    );

  const budget = budgetQuery.data;
  const expense = expensesQuery.data.find((e) => e.expenseId === expenseId);
  if (!expense)
    return (
      <p role="alert" className="text-sauce">
        Expense not found
      </p>
    );

  const backToBudget = () =>
    navigate({ to: "/budgets/$budgetId", params: { budgetId } });

  return (
    <div className="space-y-8">
      <Link
        to="/budgets/$budgetId"
        params={{ budgetId }}
        className="text-sm font-medium text-sauce"
      >
        Back to {budget.name}
      </Link>
      <h1>Edit expense</h1>
      <ExpenseForm
        initial={expense}
        submitLabel="Save changes"
        pendingLabel="Saving…"
        memberIds={budget.members.map((m) => m.clerkId)}
        currentUserId={userId}
        currency={budget.currency ?? "EUR"}
        isPending={update.isPending}
        error={update.error?.message}
        onCancel={backToBudget}
        onSubmit={(values) =>
          update.mutate(
            { expenseId, data: values },
            {
              onSuccess: () => {
                toast.success("Changes saved");
                backToBudget();
              },
            },
          )
        }
      />
    </div>
  );
};
