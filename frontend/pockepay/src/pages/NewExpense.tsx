import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { useAuth } from "@clerk/react";
import { toast } from "sonner";
import { useBudget } from "@/hooks/useBudget";
import { useExpenseMutations } from "@/hooks/useExpenseMutations";
import { ExpenseForm } from "@/components/ExpenseForm";

export const NewExpense = () => {
  const { budgetId } = useParams({
    from: "/budgets/$budgetId/expenses/new-expense",
  });
  const { userId } = useAuth();
  const navigate = useNavigate();
  const { data: budget, isPending, isError, error } = useBudget(budgetId);
  const { create } = useExpenseMutations(budgetId);

  if (isPending || !userId) return <p role="status">Loading…</p>;
  if (isError)
    return (
      <p role="alert" className="text-sauce">
        Error: {error.message}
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
      <h1>New expense</h1>
      <ExpenseForm
        memberIds={budget.members.map((m) => m.clerkId)}
        currentUserId={userId}
        currency={budget.currency ?? "EUR"}
        isPending={create.isPending}
        error={create.error?.message}
        onCancel={backToBudget}
        onSubmit={(values) =>
          create.mutate(values, {
            onSuccess: () => {
              toast.success("Expense added");
              backToBudget();
            },
          })
        }
      />
    </div>
  );
};
