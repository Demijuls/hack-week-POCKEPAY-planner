import { Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { btnPrimary } from "@/lib/buttons";

export const ErrorPage = ({ error, reset }: ErrorComponentProps) => {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
      <h1>Oh no, where did everything go?</h1>
      <p className="max-w-xs text-muted-foreground">
        An unexpected error happened. You can try again or go back home.
      </p>
      {import.meta.env.DEV && (
        <pre className="max-w-full overflow-auto rounded-2xl bg-muted p-3 text-left text-xs">
          {message}
        </pre>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className={btnPrimary} onClick={reset}>
          Try again
        </Button>
        <Button
          nativeButton={false}
          render={<Link to="/" />}
          className={btnPrimary}
        >
          Back home
        </Button>
      </div>
    </div>
  );
};
