import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("eve.holt@reqres.in");
  const [password, setPassword] = useState("cityslicka");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const loginHandler = (e) => {
    e.preventDefault();

    const enteredEmail = email.trim().toLowerCase();
    const enteredPassword = password.trim();

    if (!enteredEmail || !enteredPassword) {
      setError("Please enter both email and password.");
      return;
    }

    const storedUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    const defaultUser = {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    };

    const validUser = storedUser || defaultUser;
    const validEmail = validUser.email?.trim().toLowerCase();

    if (
      enteredEmail === validEmail &&
      enteredPassword === validUser.password
    ) {
      localStorage.setItem("token", "dummy-token");
      localStorage.setItem("user", JSON.stringify(validUser));
      navigate("/explore");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="page auth-page auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">🌍</div>
          <div className="brand-text">
            <h1>WanderLog</h1>
            <p>Your journey. Your bucket list.</p>
          </div>
        </div>

        <p className="auth-intro">
          Welcome back! Sign in to continue your adventures.
        </p>

        <form onSubmit={loginHandler} className="auth-form">
          <input
            className="input-field"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

            <button className="button primary">Sign In</button>
        </form>

        <Link to="#" className="forgot-link">
          Forgot password?
        </Link>

        <p className="secondary-text">or</p>

        <button className="button secondary google-button" type="button">
          <span className="google-icon">G</span>
          Continue with Google
        </button>

        <p className="bottom-note">
          Don’t have an account? <Link to="/register">Create account</Link>
        </p>

        <p className="error-text">{error}</p>
      </div>
    </div>
  );
}

export default Login;
