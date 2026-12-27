import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/user/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>Hello "/user/"!</div>
      <div>
        <p>Here you will see your invitations soon!</p>
      </div>
    </div>
  );
}
