import { useQuery } from "@tanstack/react-query";
import { getBudgets } from "../adapters/api";

export type Budget = {
  budgetId: string;
  name: string;
};

export const Dashboard = () => {
  const {
    data: budgets,
    isPending,
    isError,
    error,
  } = useQuery<Budget[]>({
    queryKey: ["budgets"],
    queryFn: getBudgets,
  });

  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <>
      <h1>Hi, Username!</h1>
      <h2>
        Create a group or your personal budget planner, invite your friends, and
        split the expenses
      </h2>
      <h3>Step 1:</h3>
      <button type="button" onClick={() => console.log("Click my")}>
        Create my budget
      </button>
      <button type="button" onClick={() => console.log("Click group")}>
        Create group budget
      </button>
      <h4>My budgets</h4>
      <div>
        {budgets.length === 0 ? (
          <span>You will see your budgets here</span>
        ) : null}
      </div>
      <ul>
        {budgets.map((b) => (
          <li key={b.budgetId}>{b.name}</li>
        ))}
      </ul>
    </>
  );
};
