// import * as React from "react";
import { createRootRoute } from "@tanstack/react-router";
// import {
//   Show,
//   SignInButton,
//   SignOutButton,
//   SignUpButton,
//   UserButton,
// } from "@clerk/react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createRootRoute({
  component: AppLayout,
});

// function RootComponent() {
//   return (
//     <React.Fragment>
//       <AppLayout>
//         <Show when="signed-out">
//           <SignInButton />
//           <SignUpButton />
//         </Show>
//         <Show when="signed-in">
//           <UserButton />
//           <SignOutButton />
//           <Link to="/">Home</Link>
//           <Link to="/budgets">Budgets</Link>
//           <Link to="/user">User</Link>
//           <Link to="/friends">Friends</Link>
//         </Show>
//       </AppLayout>
//       <Outlet />
//     </React.Fragment>
//   );
// }
