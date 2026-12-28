import { createFileRoute } from "@tanstack/react-router";
import { NewExpense } from "../../../../pages/NewExpense";

export const Route = createFileRoute("/budgets/$budgetId/expenses/new-expense")({
  component: NewExpense,
});
