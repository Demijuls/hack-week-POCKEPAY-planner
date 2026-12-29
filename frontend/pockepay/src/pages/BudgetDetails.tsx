import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { useBudget } from "../hooks/useBudget";
import { useState } from "react";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import { EditBudget } from "../components/EditBudget";

import { useAuth } from "@clerk/react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const primaryBtn = "h-11 rounded-full border-2 border-sauce text-base";
const secondaryBtn = "h-11 rounded-full text-base";

export const BudgetDetailPage = () => {
  const { userId } = useAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const { budgetId } = useParams({ from: "/budgets/$budgetId/" });
  const { data, isPending, isError, error } = useBudget(budgetId);
  const navigate = useNavigate();
  const { del } = useBudgetMutations();
  const [isEditing, setIsEditing] = useState(false);
  const [inviteLink, setInviteLink] = useState<string | null>(null);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;
  if (isEditing)
    return <EditBudget budget={data} onDone={() => setIsEditing(false)} />;

  const isOwner = data.ownerId === userId;

  const createInvite = () => {
    setInviteLink(`${window.location.origin}/invite/${crypto.randomUUID()}`);
  };

  return (
    <div className="space-y-6">
      <Link to="/budgets/" className="text-sm font-medium text-sauce">
        All budgets
      </Link>
      {isEditing ? (
        <EditBudget budget={data} onDone={() => setIsEditing(false)} />
      ) : (
        <>
          <h1>Budget name: {data.name}</h1>
          {data.description && (
            <p className="text-muted-foreground">{data.description}</p>
          )}
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span> Planned: {data.plannedAmount ?? ""} </span>
            <span> Spent: {data.spentAmount}</span>
            <span> Currency: {data.currency ?? ""}</span>
            <span> Members: {data.members.length}</span>
          </p>

          {isOwner && (
            <Button type="button" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          )}

          <div className="flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={
                <Link
                  to="/budgets/$budgetId/expenses/new-expense"
                  params={{ budgetId }}
                />
              }
              className={primaryBtn}
            >
              Add expense
            </Button>

            <Button
              type="button"
              variant="outline"
              className={secondaryBtn}
              onClick={createInvite}
            >
              Add member
            </Button>

            {isOwner && (
              <Button
                type="button"
                variant="outline"
                className={secondaryBtn}
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
            )}
          </div>

          {inviteLink && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                readOnly
                value={inviteLink}
                name="invite"
                id="invite"
                aria-label="Invite link"
                onFocus={(e) => e.target.select()}
                className="h-11 w-full rounded-full border border-input bg-field px-5 text-base"
              />
              <Button
                type="button"
                className={primaryBtn}
                onClick={async () => {
                  await navigator.clipboard.writeText(inviteLink);
                  toast.success("Link copied");
                }}
              >
                Copy link
              </Button>
            </div>
          )}
          {isOwner && (
            <div className="space-y-2">
              <Button
                type="button"
                variant="destructive"
                className={secondaryBtn}
                onClick={() => setConfirmOpen(true)}
              >
                Delete budget
              </Button>
              {del.isError && (
                <p role="alert" className="text-sm text-sauce">
                  Error: {del.error.message}
                </p>
              )}
            </div>
          )}

          <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this budget?</AlertDialogTitle>
                <AlertDialogDescription>
                  “{data.name}” and all its expenses will be removed for every
                  member. This can't be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() =>
                    del.mutate(budgetId, {
                      onSuccess: () => {
                        toast.success("Budget deleted");
                        navigate({ to: "/budgets" });
                      },
                    })
                  }
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
};
