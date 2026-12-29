import { Show } from "@clerk/react";
import { Dashboard } from "../components/Dashboard";
import { Landing } from "@/components/Landing";

export const HomePage = () => {
  return (
    <div>
      <div>
        <Show when="signed-in">
          <Dashboard />
        </Show>
        <Show when="signed-out">
          <Landing />
        </Show>
      </div>
    </div>
  );
};
