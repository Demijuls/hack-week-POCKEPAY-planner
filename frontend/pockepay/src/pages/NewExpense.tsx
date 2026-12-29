import { Link, useParams } from "@tanstack/react-router";

export const NewExpense = () => {
  const { budgetId } = useParams({
    from: "/budgets/$budgetId/expenses/new-expense",
  });

  return (
    <>
      <Link to="/budgets/$budgetId" params={{ budgetId }}>
        Return
      </Link>
      <h1>New expense:</h1>
      <form action="submit">
        <button type="submit">Add expense</button>
      </form>
    </>
  );
};
