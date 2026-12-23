import { useState } from "react";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import { canUseGlass } from "./glass";

export default function App() {
  const [glass] = useState(canUseGlass);
  // null while signed out. Holds { email } once signed in.
  const [user, setUser] = useState(null);

  if (user) {
    return (
      <div className="page page--top">
        <HomePage glass={glass} email={user.email} onSignOut={() => setUser(null)} />
      </div>
    );
  }

  return (
    <div className="page">
      <LoginPage glass={glass} onSuccess={setUser} />
    </div>
  );
}
