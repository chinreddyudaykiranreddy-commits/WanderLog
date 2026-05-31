import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("eve.holt@reqres.in");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const registerHandler = (e) => {
    e.preventDefault();

    const enteredEmail = email.trim().toLowerCase();
    const enteredPassword = password.trim();

    if (!enteredEmail || !enteredPassword) {
      setError("Please enter both email and password.");
      return;
    }

    const user = { email: enteredEmail, password: enteredPassword };
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", "dummy-token");
    navigate("/explore");
  };

  return (
    <div className="page auth-page auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">🌍</div>
          <div className="brand-text">
            <h1>WanderLog</h1>
            <p>Start your journey with a new account.</p>
          </div>
        </div>

        <p className="auth-intro">
          Create your account and build your travel bucket list.
        </p>

        <form onSubmit={registerHandler} className="auth-form">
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

          <button className="button primary">Create Account</button>
        </form>

        <p className="bottom-note">
          Already have an account? <Link to="/">Sign in</Link>
        </p>

        <p className="error-text">{error}</p>
      </div>
    </div>
  );
}

export default Register;
