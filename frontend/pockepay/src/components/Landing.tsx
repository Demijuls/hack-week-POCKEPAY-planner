import { SignInButton, SignUpButton } from "@clerk/react";
import { Button } from "@/components/ui/button";

const features = ["Shared budgets", "Split expenses", "Settle up"];

export const Landing = () => (
  <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 text-center">
    <h1>Pockepay</h1>
    <p className="max-w-sm text-lg text-muted-foreground">
      Plan budgets with friends, split every expense fairly and see who owes
      what, all in one place
    </p>
    <ul className="flex flex-wrap justify-center gap-2">
      {features.map((f) => (
        <li
          key={f}
          className="rounded-full bg-secondary px-4 py-1 text-sm font-medium text-secondary-foreground"
        >
          {f}
        </li>
      ))}
    </ul>
    <div className="flex w-full max-w-xs flex-col gap-3">
      <SignUpButton mode="modal">
        <Button className="h-14 rounded-full border-2 border-sauce text-lg">
          Create account
        </Button>
      </SignUpButton>
      <SignInButton mode="modal">
        <Button
          variant="secondary"
          className="h-14 rounded-full border-2 border-sauce text-lg"
        >
          Sign in
        </Button>
      </SignInButton>
    </div>
  </div>
);
