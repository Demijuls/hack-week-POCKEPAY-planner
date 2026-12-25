import {
  Show,
  SignInButton,
  SignOutButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";
import { Dashboard } from "./pages/Dashboard";

function App() {
  return (
    <>
      <header>
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
          <SignOutButton />
        </Show>
      </header>
      <div>
        <Show when="signed-in">
          <Dashboard />
        </Show>
      </div>
    </>
  );
}

export default App;
