import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "../../components/Dashboard";

export const Route = createFileRoute("/budgets/")({
  component: Dashboard,
});

// function RouteComponent() {
//   return (
//     <div>
//       <div>Hello "/budgets/"!</div>
//       <Dashboard />
//     </div>
//   );
// }
