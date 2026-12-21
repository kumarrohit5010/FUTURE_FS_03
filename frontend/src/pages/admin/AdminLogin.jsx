import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { Coffee, LockKeyhole } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setError("");
    try {
      const { data } = await API.post("/auth/login", form);
      login(data.admin, data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <form className="form-card admin-form admin-auth-card" onSubmit={handleSubmit}>
        <Link to="/" className="logo admin-logo"><span className="logo-mark"><Coffee size={21} /></span><span>Cozy Cup<small>CAFÉ · DHARAN</small></span></Link>
        <div className="admin-auth-heading"><span className="auth-icon"><LockKeyhole size={21} /></span><span className="eyebrow">TEAM ACCESS</span><h1>Welcome back.</h1><p>Sign in to manage your café.</p></div>

        <label>Email address<input
          type="email"
          autoComplete="username"
          placeholder="you@cozycup.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        /></label>

        <label>Password<input
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        /></label>

        <button className="btn" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="admin-auth-links">
          <Link to="/admin/setup" className="back-home">First time here? Set up the admin account</Link>
          <Link to="/" className="back-home">← Back to Cozy Cup</Link>
        </div>
      </form>
    </main>
  );
}

export default Login;