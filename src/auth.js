// Demo only. Replace the body with your real sign-in request.
// The demo account below is the only one that signs in.
export const DEMO_ACCOUNT = {
  email: "demo@example.com",
  password: "password123",
};

export async function signIn({ email, password }) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const ok =
    email.toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password;
  if (!ok) {
    throw new Error("That email and password don't match. Try again.");
  }
  return { ok: true };
}
