import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { useBudget } from "../hooks/useBudget";
import { useState } from "react";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import { EditBudget } from "../components/EditBudget";

export const BudgetDetailPage = () => {
  const { budgetId } = useParams({ from: "/budgets/$budgetId/" });
  const { data, isPending, isError, error } = useBudget(budgetId);
  const navigate = useNavigate();
  const { del } = useBudgetMutations();
  const [isEditing, setIsEditing] = useState(false);
  const [inviteLink, setInviteLink] = useState<string | null>(null);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  const createInvite = () => {
    setInviteLink(`${window.location.origin}/invite/${crypto.randomUUID()}`);
  };

  return (
    <>
      <Link to="/budgets/"> All budgets </Link>
      {isEditing ? (
        <EditBudget budget={data} onDone={() => setIsEditing(false)} />
      ) : (
        <>
          {
            <>
              <h1>Budget name: {data.name}</h1>
              {data.description && <p>{data.description}</p>}
              <p>
                Planned: {data.plannedAmount ?? ""}
                Spent: {data.spentAmount}
                Currency: {data.currency ?? ""}
                Members: {data.members.length}
              </p>
            </>
          }
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <Link
            to="/budgets/$budgetId/expenses/new-expense"
            params={{ budgetId }}
          >
            Add expense
          </Link>

          <button type="button" onClick={createInvite}>
            Add member
          </button>

          {inviteLink && (
            <div>
              <input
                readOnly
                value={inviteLink}
                name="invite"
                id="invite"
                onFocus={(e) => e.target.select()}
              />
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(inviteLink)}
              >
                Copy link
              </button>
            </div>
          )}
        </>
      )}

      <button
        type="button"
        disabled={del.isPending}
        onClick={() => {
          if (!confirm("Delete this budget? This can't be undone.")) return;
          del.mutate(budgetId, {
            onSuccess: () => navigate({ to: "/budgets" }),
          });
        }}
      >
        {del.isPending ? "Deleting" : "Delete"}
      </button>
      {del.isError && <p>Error: {del.error.message}</p>}
    </>
  );
};
