import { useState } from "react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import API from "../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      await API.post("/messages", form);
      setStatus("Thank you! Your message has been sent.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus(
        error.response?.data?.message || "Unable to send message."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">LET’S START A CONVERSATION</span>
        <h1>We’re all <em>ears.</em></h1>
        <p>A question, a kind word, or just want to say hello? Drop us a line.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <span className="eyebrow">COME ON IN</span>
          <h2>Find your way to us.</h2>
          <p>We’re right here in Dharan, ready when you are.</p>
          <div className="contact-detail"><span><MapPin size={19} /></span><div><strong>Find us</strong><p>Dharan, Sunsari, Nepal</p></div></div>
          <div className="contact-detail"><span><Phone size={19} /></span><div><strong>Give us a ring</strong><a href="tel:+9779817705010">+977 9817705010</a></div></div>
          <div className="contact-detail"><span><Mail size={19} /></span><div><strong>Send us a note</strong><a href="mailto:kumarikshant@gmail.com">kumarikshant@gmail.com</a></div></div>
          <div className="contact-detail"><span><Clock3 size={19} /></span><div><strong>Our hours</strong><p>Every day · 8:00 AM – 9:00 PM</p></div></div>
        </div>

        <form className="form-card contact-form" onSubmit={handleSubmit}>
          <div className="form-intro"><h2>Send us a message</h2><p>We’ll get back to you as soon as we can.</p></div>
          <label>Your name<input
            autoComplete="name"
            placeholder="What should we call you?"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          /></label>

          <label>Email address<input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          /></label>

          <label>Subject<input
            placeholder="What’s on your mind?"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            required
          /></label>

          <label>Your message<textarea
            placeholder="Write us a little note…"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          /></label>

          <button className="btn" disabled={submitting}>{submitting ? "Sending…" : "Send message"}</button>
          {status && <p className={`form-status${status.startsWith("Thank") ? " success" : " error"}`} role="status">{status}</p>}
        </form>
      </section>
    </main>
  );
}

export default Contact;