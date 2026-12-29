import { Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const ErrorPage = ({ error, reset }: ErrorComponentProps) => (
  <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
    <h1>Something went wrong</h1>
    <p className="max-w-xs text-muted-foreground">
      An unexpected error happened. You can try again or go back home.
    </p>
    {import.meta.env.DEV && (
      <pre className="max-w-full overflow-auto rounded-2xl bg-muted p-3 text-left text-xs">
        {error.message}
      </pre>
    )}
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        className="h-11 rounded-full border-2 border-sauce px-8 text-base"
        onClick={reset}
      >
        Try again
      </Button>
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link to="/" />}
        className="h-11 rounded-full px-8 text-base"
      >
        Back home
      </Button>
    </div>
  </div>
);
