import { createFileRoute } from "@tanstack/react-router";
import { NewBudget } from "../../pages/NewBudget";

export const Route = createFileRoute("/budgets/new-budget")({
  component: NewBudget,
});
