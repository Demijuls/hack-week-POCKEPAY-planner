import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "../components/Dashboard";
import { Show } from "@clerk/react";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>Hello "/"!</div>
      <div>
        <Show when="signed-in">
          <Dashboard />
        </Show>
        <Show when="signed-out">
          <div>
            <h1>Register to see more!</h1>
          </div>
        </Show>
      </div>
    </div>
  );
}
