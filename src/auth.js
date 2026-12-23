// Demo only. Replace the body with your real sign-in request.
// Demo account: demo@example.com / password123
export async function signIn({ email, password }) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const ok = email.toLowerCase() === "demo@example.com" && password === "password123";
  if (!ok) {
    throw new Error("That email and password don't match. Try again.");
  }
  return { ok: true };
}
