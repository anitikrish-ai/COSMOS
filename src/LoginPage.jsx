import LoginForm from "./LoginForm";
import { Surface } from "./Surface";

export default function LoginPage({ glass, onSuccess }) {
  return (
    <Surface glass={glass} radius={36} className="card">
      <LoginForm glass={glass} onSuccess={onSuccess} />
    </Surface>
  );
}
