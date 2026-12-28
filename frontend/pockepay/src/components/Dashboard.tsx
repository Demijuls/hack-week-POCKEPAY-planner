import { Link } from "@tanstack/react-router";
import { useBudgets } from "../hooks/useBudgets";
import { useUser } from "@clerk/react";

export const Dashboard = () => {
  const { data: budgets, isPending, isError, error } = useBudgets();
  const { user, isLoaded } = useUser();

  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <>
      <h1>Hi, {isLoaded ? (user?.firstName ?? "there") : "there!"} </h1>
      <h2>
        Create a group or your personal budget planner, invite your friends, and
        split the expenses
      </h2>
      <button type="button" onClick={() => console.log("Click my")}>
        Add expense
      </button>
      <button type="button" onClick={() => console.log("Click group")}>
        Create budget
      </button>
      <h4>My budgets and expenses:</h4>
      {budgets?.length === 0 ? (
        <span>You will see your budgets here</span>
      ) : (
        <ul>
          {budgets.map((b) => (
            <li key={b.budgetId}>
              <Link to={"/budgets/$budgetId"} params={{ budgetId: b.budgetId }}>
                {b.name}
              </Link>
              <span>Planned: {b.plannedAmount ?? ""}</span>
              <span>Spent: {b.spentAmount} </span>
              <span>Members: {b.members.length}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
