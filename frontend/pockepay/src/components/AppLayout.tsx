import { Link, Outlet } from "@tanstack/react-router";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { House, Receipt, UserRound } from "lucide-react";

const tab =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 border-t-2 border-transparent text-xs font-medium text-muted-foreground data-[status=active]:border-sauce data-[status=active]:text-sauce";

export const AppLayout = () => (
  <div className="min-h-dvh bg-background text-foreground">
    <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-6">
      <Outlet />
    </main>

    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 border-t bg-background pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex max-w-2xl">
        <Link to="/" activeOptions={{ exact: true }} className={tab}>
          <House aria-hidden className="size-5" />
          Home
        </Link>
        <Link to="/expenses" className={tab}>
          <Receipt aria-hidden className="size-5" />
          Expenses
        </Link>
        <div className={tab}>
          <Show when="signed-in">
            <UserButton />
            <span>Me</span>
          </Show>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="flex flex-col items-center gap-1"
              >
                <UserRound aria-hidden className="size-5" />
                Sign in
              </button>
            </SignInButton>
          </Show>
        </div>
      </div>
    </nav>
  </div>
);
