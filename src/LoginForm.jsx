import { useId, useRef, useState } from "react";
import { GlassButton, GlassSwitch, useGlassTone } from "@glass-hq/liquid-glass/react";
import { DEMO_ACCOUNT, signIn } from "./auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailProblem(value) {
  const v = value.trim();
  if (!v) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(v)) return "Enter an email address like name@example.com.";
  return "";
}

function passwordProblem(value) {
  return value ? "" : "Enter your password.";
}

// Used only when glass is off. Same role and state as GlassSwitch.
function PlainSwitch({ checked, onCheckedChange, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className="plain-switch"
      data-on={checked || undefined}
      onClick={() => onCheckedChange(!checked)}
      {...rest}
    >
      <span className="plain-switch-knob" aria-hidden="true" />
    </button>
  );
}

export default function LoginForm({ glass, onSuccess }) {
  // Only meaningful inside glass; returns null otherwise.
  const tone = useGlassTone();
  const uid = useId();

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | loading | done
  const [serverError, setServerError] = useState("");

  // Validate inline once a field has been left or the form was submitted,
  // never while someone is still typing their first character.
  const emailError = touched.email || submitted ? emailProblem(email) : "";
  const passwordError = touched.password || submitted ? passwordProblem(password) : "";
  const busy = phase === "loading";
  const done = phase === "done";

  function fillDemoAccount() {
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
    setServerError("");
    setSubmitted(false);
    setTouched({ email: false, password: false });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setServerError("");

    const eProblem = emailProblem(email);
    const pProblem = passwordProblem(password);
    if (eProblem || pProblem) {
      (eProblem ? emailRef : passwordRef).current?.focus();
      return;
    }

    setPhase("loading");
    try {
      await signIn({ email: email.trim(), password, keepSignedIn });
      setPhase("done");
      // Let the success message show briefly before moving on.
      setTimeout(() => onSuccess?.({ email: email.trim() }), 700);
    } catch (error) {
      setPhase("idle");
      // Deliberately vague: don't reveal whether the email exists.
      setServerError(error.message);
      passwordRef.current?.focus();
    }
  }

  // Glass gets its own button and switch. Without glass, plain elements carry the same semantics.
  const ButtonTag = glass ? GlassButton : "button";
  const buttonProps = glass ? { tint: "rgba(10, 108, 255, 0.9)" } : {};
  const buttonClass = glass ? "primary" : "primary primary--solid";
  const Toggle = glass ? GlassSwitch : PlainSwitch;

  // Text color follows the glass behind the form, so it stays readable as the background changes.
  const dataTone = glass ? tone ?? "light" : "solid";

  return (
    <form className="login" data-tone={dataTone} noValidate onSubmit={handleSubmit}>
      <header className="login-head">
        <h1>Welcome back</h1>
        <p>Sign in to pick up where you left off.</p>
      </header>

      <div className="demo-hint">
        <p>
          Demo account: <code>{DEMO_ACCOUNT.email}</code> / <code>{DEMO_ACCOUNT.password}</code>
        </p>
        <button type="button" className="text-button" onClick={fillDemoAccount}>
          Use demo account
        </button>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-email`}>Email</label>
        <input
          ref={emailRef}
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setServerError("");
          }}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          aria-invalid={emailError ? "true" : undefined}
          aria-describedby={emailError ? `${uid}-email-error` : undefined}
        />
        {emailError && (
          <p className="field-error" id={`${uid}-email-error`}>
            {emailError}
          </p>
        )}
      </div>

      <div className="field">
        <div className="label-row">
          <label htmlFor={`${uid}-password`}>Password</label>
          <a className="text-link text-link--small" href="/forgot-password">
            Forgot password?
          </a>
        </div>
        <div className="input-wrap">
          <input
            ref={passwordRef}
            id={`${uid}-password`}
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            autoCapitalize="none"
            spellCheck={false}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setServerError("");
            }}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            aria-invalid={passwordError ? "true" : undefined}
            aria-describedby={passwordError ? `${uid}-password-error` : undefined}
          />
          <button
            type="button"
            className="reveal"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((s) => !s)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {passwordError && (
          <p className="field-error" id={`${uid}-password-error`}>
            {passwordError}
          </p>
        )}
      </div>

      <div className="row">
        <span className="row-label" id={`${uid}-keep`}>
          Keep me signed in
        </span>
        <Toggle
          checked={keepSignedIn}
          onCheckedChange={setKeepSignedIn}
          aria-labelledby={`${uid}-keep`}
        />
      </div>

      {serverError && (
        <p className="form-error" role="alert">
          {serverError}
        </p>
      )}

      {done && (
        <p className="form-success" role="status">
          Signed in. Taking you to your account…
        </p>
      )}

      <ButtonTag
        type="submit"
        className={buttonClass}
        disabled={busy || done}
        aria-busy={busy || undefined}
        {...buttonProps}
      >
        {busy ? "Signing in…" : "Sign in"}
      </ButtonTag>

      <p className="login-foot">
        New here? <a href="/create-account">Create an account</a>
      </p>
    </form>
  );
}
