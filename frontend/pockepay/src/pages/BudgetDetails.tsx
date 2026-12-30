import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { useBudget } from "../hooks/useBudget";
import { useState } from "react";
import { useBudgetMutations } from "../hooks/useBudgetMutations";
import { EditBudget } from "../components/EditBudget";
import { btnPrimary, btnSecondary } from "@/lib/buttons";
import { X } from "lucide-react";
// import { useAuth } from "@clerk/react";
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
import { Card, CardContent } from "@/components/ui/card";
import { formatMoney } from "@/lib/format";
import { ownerFilterOptions, type OwnerFilter } from "@/lib/filters";
import { FilterToggle } from "@/components/FilterToggle";
import { ExpenseList } from "@/components/ExpenseList";
import { useCreateInvitation } from "@/hooks/useInvitation";

const Stat = ({
  label,
  value,
  big,
  className = "",
}: {
  label: string;
  value: string;
  big?: boolean;
  className?: string;
}) => (
  <Card className={`shadow-sm ${className}`}>
    <CardContent className="p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p
        className={`wrap-break-word font-bold tabular-nums ${big ? "text-3xl" : "text-xl"}`}
      >
        {value}
      </p>
    </CardContent>
  </Card>
);

const secondaryBtn =
  "h-12 rounded-full border-2 border-primary/40 bg-card px-7 text-base font-semibold text-primary shadow-none hover:bg-ketchup/10";

export const BudgetDetailPage = () => {
  // const { userId } = useAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { budgetId } = useParams({ from: "/budgets/$budgetId/" });
  const { data, isPending, isError, error } = useBudget(budgetId);
  const navigate = useNavigate();
  const { del } = useBudgetMutations();
  const [isEditing, setIsEditing] = useState(false);
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [expenseFilter, setExpenseFilter] = useState<OwnerFilter>("all");
  const createInvitation = useCreateInvitation();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;
  if (isEditing)
    return <EditBudget budget={data} onDone={() => setIsEditing(false)} />;

  // const isOwner = data.ownerId === userId;
  const currency = data.currency ?? "EUR";

  const createInvite = () =>
    createInvitation.mutate(budgetId, {
      onSuccess: (inv) =>
        setInviteLink(`${window.location.origin}/invite/${inv.invitationId}`),
      onError: (err) => toast.error(err.message),
    });

  return (
    <div className="space-y-8">
      <Link to="/budgets/" className="text-sm font-medium text-sauce">
        All budgets
      </Link>
      {isEditing ? (
        <EditBudget budget={data} onDone={() => setIsEditing(false)} />
      ) : (
        <>
          <h1>{data.name}</h1>
          {data.description && (
            <p className="text-muted-foreground">{data.description}</p>
          )}

          <Button
            nativeButton={false}
            render={
              <Link
                to="/budgets/$budgetId/expenses/new-expense"
                params={{ budgetId }}
              />
            }
            className={btnPrimary}
          >
            Add expense
          </Button>

          {/* <Button type="button" className={secondaryBtn} onClick={createInvite}>
            Add member
          </Button> */}
          {inviteLink ? (
            <Button
              type="button"
              className={`${btnSecondary} w-12 px-0`}
              aria-label="Close invitation"
              onClick={() => setInviteLink(null)}
            >
              <X aria-hidden className="size-5" />
            </Button>
          ) : (
            <Button
              type="button"
              className={btnSecondary}
              onClick={createInvite}
              disabled={createInvitation.isPending}
            >
              Add member
            </Button>
          )}

          {inviteLink && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                readOnly
                value={inviteLink}
                name="invite"
                id="invite"
                aria-label="Invite link"
                onFocus={(e) => e.target.select()}
                className="h-11 w-full rounded-full border border-input bg-field px-5 text-background"
              />
              <Button
                type="button"
                className={btnPrimary}
                onClick={async () => {
                  await navigator.clipboard.writeText(inviteLink);
                  toast.success("Link copied");
                }}
              >
                Copy link
              </Button>
              {/* <Button
                type="button"
                className={btnSecondary}
                onClick={() => setInviteLink(null)}
              >
                Close
              </Button> */}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Stat
              big
              className="col-span-2"
              label="Total spent"
              value={formatMoney(data.spentAmount, currency)}
            />
            <Stat
              label="Planned"
              value={
                data.plannedAmount != null
                  ? formatMoney(data.plannedAmount, currency)
                  : "—"
              }
            />
            <Stat label="Members" value={String(data.members.length)} />
          </div>

          <>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                className={secondaryBtn}
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">Expenses</h2>
              <FilterToggle
                label="Filter expenses"
                value={expenseFilter}
                onChange={setExpenseFilter}
                options={ownerFilterOptions}
              />
              <ExpenseList
                budgetId={budgetId}
                currency={currency}
                filter={expenseFilter}
              />
            </section>

            <div className="space-y-2">
              <Button
                type="button"
                variant="destructive"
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
          </>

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
