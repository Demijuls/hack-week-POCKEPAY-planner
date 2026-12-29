import { Show } from "@clerk/react";
import { Dashboard } from "../components/Dashboard";

export const HomePage = () => {
  return (
    <div>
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
};
