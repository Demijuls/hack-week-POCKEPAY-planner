import { EditExpense } from "@/pages/EditExpense";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/budgets/$budgetId/expenses/$expenseId/edit",
)({
  component: EditExpense,
});
