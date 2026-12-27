import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/budgets/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>Hello "/budgets/"!</div>
    </div>
  );
}
