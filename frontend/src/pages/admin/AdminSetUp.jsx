import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api";
import { Coffee, ShieldCheck } from "lucide-react";

function Setup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    setupKey: "",
  });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setMessage("");
    try {
      await API.post("/auth/setup", form);
      setMessage("Admin created successfully. Please log in.");
      setTimeout(() => navigate("/admin/login"), 1200);
    } catch (error) {
      setMessage(error.response?.data?.message || "Admin setup failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <form className="form-card admin-form admin-auth-card" onSubmit={handleSubmit}>
        <Link to="/" className="logo admin-logo"><span className="logo-mark"><Coffee size={21} /></span><span>Cozy Cup<small>CAFÉ · DHARAN</small></span></Link>
        <div className="admin-auth-heading"><span className="auth-icon"><ShieldCheck size={21} /></span><span className="eyebrow">ONE-TIME SETUP</span><h1>Set up your team.</h1><p>Create the first administrator account.</p></div>

        <label>Full name<input autoComplete="name" placeholder="Your name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>

        <label>Email address<input type="email" autoComplete="email" placeholder="you@cozycup.com" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>

        <label>Password<input type="password" autoComplete="new-password" minLength="8" placeholder="At least 8 characters" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>

        <label>Setup key<input type="password" placeholder="Provided by your administrator" value={form.setupKey}
          onChange={(e) => setForm({ ...form, setupKey: e.target.value })} required />
        </label>

        <button className="btn" disabled={submitting}>{submitting ? "Creating account…" : "Create account"}</button>
        {message && <p className={`form-status${message.startsWith("Admin created") ? " success" : " error"}`} role="status">{message}</p>}
        <Link to="/admin/login" className="back-home">Already set up? Sign in</Link>
      </form>
    </main>
  );
}

export default Setup;