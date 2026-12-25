import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLE_HOME } from "../services/auth";
import logo from "../assets/spec-logo.png";
import "../styles/login.css";
import ThemeToggle from "../components/ThemeToggle";


const MEMBER_PORTAL_URL = import.meta.env.VITE_MEMBER_PORTAL_URL || "#";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) {
  return (
    <Navigate
      to={ROLE_HOME[user.role] || "/login"}
      replace
    />
  );
}

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const u = await login(email.trim(), password);
      navigate(ROLE_HOME[u.role] || "/login", { replace: true });
    } catch (err) {
      setError(err.message === "NOT_STAFF" ? "staff-only" : err.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <div className="login-theme-toggle">
  <ThemeToggle />
</div>
      <div className="login-bg" aria-hidden="true">
        <i className="l-shape l-big" />
        <i className="l-shape l-small" />
        <i className="l-shape l-mid" />
        <i className="l-shape l-c1" />
        <i className="l-shape l-c2" />
        <i className="l-shape l-c3" />
        <i className="l-shape l-c4" />
      </div>

      <div className="login-box">
        <img className="login-logo" src={logo} alt="SPEC logo" />

        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="username" placeholder="you@spec.club" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label htmlFor="password">Password</label>
          <div className="login-field">
            <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" className="login-show" onClick={() => setShowPassword((s) => !s)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error === "staff-only" ? (
            <div className="login-error" role="alert">
              This area is for club staff. Members should use the <a href={MEMBER_PORTAL_URL}>member portal</a>.
            </div>
          ) : (
            error && <div className="login-error" role="alert">{error}</div>
          )}

          <button className="login-btn" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        </form>

        <p className="login-foot">
          Are you a member? <a href={MEMBER_PORTAL_URL}>Go to the member portal</a>
        </p>
      </div>
    </div>
  );
}
