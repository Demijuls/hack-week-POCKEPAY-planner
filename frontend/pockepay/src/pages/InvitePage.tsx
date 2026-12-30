import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { SignInButton, SignUpButton, useAuth } from "@clerk/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { btnPrimary, btnSecondary } from "@/lib/buttons";
import { useAcceptInvitation, useInvitation } from "@/hooks/useInvitation";

const SignInPrompt = () => (
  <>
    <p className="text-[18px] text-muted-foreground">
      Sign in or create an account to join this budget.
    </p>
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <SignInButton mode="modal" forceRedirectUrl={window.location.href}>
        <Button className={btnPrimary}>Sign in</Button>
      </SignInButton>
      <SignUpButton mode="modal" forceRedirectUrl={window.location.href}>
        <Button className={btnSecondary}>Create account</Button>
      </SignUpButton>
    </div>
  </>
);

const InviteActions = ({ invitationId }: { invitationId: string }) => {
  const navigate = useNavigate();
  const invitation = useInvitation(invitationId);
  const accept = useAcceptInvitation();

  if (invitation.isPending) return <p role="status">Loading…</p>;

  if (invitation.isError)
    return (
      <>
        <p role="alert" className="font-medium text-sauce">
          This invitation is invalid, expired or already used.
        </p>
        <Button
          nativeButton={false}
          className={btnSecondary}
          render={<Link to="/" />}
        >
          Back home
        </Button>
      </>
    );

  return (
    <>
      <p className="text-[18px] text-muted-foreground">
        <p className="text-[18px] text-muted-foreground">
          You've been invited to join “{invitation.data.budgetName}”.
        </p>
      </p>
      {accept.isError && (
        <p role="alert" className="text-sm font-medium text-sauce">
          Couldn't join: {accept.error.message}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          type="button"
          className={btnPrimary}
          disabled={accept.isPending}
          onClick={() =>
            accept.mutate(invitationId, {
              onSuccess: ({ budgetId }) => {
                toast.success("You joined the budget");
                navigate({
                  to: "/budgets/$budgetId",
                  params: { budgetId },
                });
              },
            })
          }
        >
          {accept.isPending ? "Joining…" : "Accept invitation"}
        </Button>
        <Button
          nativeButton={false}
          className={btnSecondary}
          render={<Link to="/" />}
        >
          No thanks
        </Button>
      </div>
    </>
  );
};

export const InvitePage = () => {
  const { invitationId } = useParams({ from: "/invite/$invitationId" });
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return <p role="status">Loading…</p>;

  return (
    <div className="mx-auto max-w-md space-y-6 py-8 text-center">
      <h1>You're invited</h1>
      {isSignedIn ? (
        <InviteActions invitationId={invitationId} />
      ) : (
        <SignInPrompt />
      )}
    </div>
  );
};
