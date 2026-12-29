import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { btnPrimary } from "@/lib/buttons";

export const NotFound = () => (
  <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
    <p aria-hidden className="font-heading text-8xl font-semibold text-sauce">
      404
    </p>
    <h1>Page not found</h1>
    <p className="max-w-xs text-muted-foreground">
      This page doesn't exist, or it was moved.
    </p>

    {/* TODO: fun meme goes here */}

    <Button
      nativeButton={false}
      render={<Link to="/" />}
      className={btnPrimary}
    >
      Back home
    </Button>
  </div>
);
