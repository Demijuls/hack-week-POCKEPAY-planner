import { Link, Outlet } from "@tanstack/react-router";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Toaster } from "@/components/ui/sonner";

const tab =
  "flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium text-background/75 transition-colors data-[status=active]:bg-background/12 data-[status=active]:font-bold data-[status=active]:text-mustard";

export const AppLayout = () => (
  <div className="min-h-dvh bg-background text-foreground">
    <main className="mx-auto w-full max-w-2xl px-5 pb-32 pt-8">
      <Outlet />
    </main>

    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] mx-auto max-w-md rounded-full text-foreground bg-primary p-1.5 shadow-lg"
    >
      <div className="flex gap-1">
        <Link to="/" activeOptions={{ exact: true }} className={tab}>
          Home
        </Link>
        <Link to="/expenses" className={tab}>
          Expenses
        </Link>
        <div className={tab}>
          <Show when="signed-in">
            <UserButton />
            <span>Me</span>
          </Show>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="size-full">
                Sign in
              </button>
            </SignInButton>
          </Show>
        </div>
      </div>
    </nav>

    <Toaster position="top-center" />
  </div>
);
