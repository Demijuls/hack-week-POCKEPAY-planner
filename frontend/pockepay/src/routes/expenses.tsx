import { ExpensesPage } from "@/pages/Expenses";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/expenses")({
  component: ExpensesPage,
});
