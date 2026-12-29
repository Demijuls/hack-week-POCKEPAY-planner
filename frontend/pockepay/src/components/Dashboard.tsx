import { Link } from "@tanstack/react-router";
// import { useBudgets } from "../hooks/useBudgets";
import { useUser } from "@clerk/react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
// import { BudgetCard } from "./BudgetCard";
import { BudgetList } from "./BudgetList";

export const Dashboard = () => {
  // const { data: budgets, isPending, isError, error } = useBudgets();
  const { user, isLoaded } = useUser();

  const firstName = isLoaded ? (user?.firstName ?? "there") : "there";

  // if (isPending) return <div>Loading...</div>;
  // if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1>Hi, {firstName} </h1>
        <p>
          Create a group or your personal budget planner, invite your friends,
          and split the expenses
        </p>
      </header>
      <section
        aria-label="Overview"
        className="grid grid-cols-2 gap-4 rounded-2xl border-l-8 border-sauce bg-accent p-5 text-accent-foreground"
      >
        <div>
          <p className="text-sm font-medium text-mustard">Total spent</p>
          <p className="wrap-break-word text-xl font-bold">—</p>
          {/* <p className="text-sm font-medium">Total owed</p>
          <p className="wrap-break-word text-xl font-bold">—</p> */}
        </div>
      </section>
      <Button
        className="h-11 w-full text-base"
        nativeButton={false}
        render={<Link to="/budgets/new-budget" />}
      >
        <Link to="/budgets/new-budget">
          <Plus aria-hidden /> Add new budget
        </Link>
      </Button>

      <section aria-labelledby="budgets-heading" className="space-y-3">
        <h2 id="budgets-heading" className="text-lg font-semibold">
          My budgets and expenses:
        </h2>
        <BudgetList />
        {/* {isPending ? (
          <p role="status">Loading…</p>
        ) : isError ? (
          <p role="alert" className="text-sauce">
            Error: {error.message}
          </p>
        ) : budgets.length === 0 ? (
          <p className="rounded-xl border border-dashed p-6 text-center text-muted-foreground">
            Create your first budget to see it here
          </p>
        ) : (
          <ul className="space-y-3">
            {budgets.map((b) => (
              <li key={b.budgetId}>
                <BudgetCard budget={b} />
              <Link
                  to={"/budgets/$budgetId"}
                  params={{ budgetId: b.budgetId }}
                >
                  {b.name}
                </Link>
                <span>Planned: {b.plannedAmount ?? ""}</span>
                <span>Spent: {b.spentAmount} </span>
                <span>Members: {b.members.length}</span>
              </li>
            ))}
          </ul>
        )} */}
      </section>
    </div>
  );
};
