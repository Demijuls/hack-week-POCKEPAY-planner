import * as React from "react";
import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import {
  Show,
  SignInButton,
  SignOutButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <header>
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
          <SignOutButton />
          <Link to="/">Home</Link>
          <Link to="/budgets">Budgets</Link>
          <Link to="/user">User</Link>
          <Link to="/friends">Friends</Link>
        </Show>
      </header>
      <Outlet />
    </React.Fragment>
  );
}
