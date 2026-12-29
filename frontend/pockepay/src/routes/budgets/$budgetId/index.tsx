import { createFileRoute } from "@tanstack/react-router";

import { BudgetDetailPage } from "../../../pages/BudgetDetails";

export const Route = createFileRoute("/budgets/$budgetId/")({
  component: BudgetDetailPage,
});
