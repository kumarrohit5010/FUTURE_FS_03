import { useState } from "react";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import API from "../services/api";

function Reservation() {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      await API.post("/reservations", form);
      setStatus("Lovely! Your reservation request is in. We’ll be in touch to confirm your table.");

      setForm({
        customerName: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        message: "",
      });
    } catch (error) {
      setStatus(
        error.response?.data?.message ||
        "Unable to submit reservation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">A SEAT WITH YOUR NAME ON IT</span>
        <h1>Let’s make it <em>an occasion.</em></h1>
        <p>Tell us when you’re coming. We’ll get the coffee ready.</p>
      </section>

      <div className="reservation-layout">
        <aside className="reservation-aside">
          <div className="reservation-aside-icon"><CalendarDays size={23} /></div>
          <h2>Good things are better shared.</h2>
          <p>Send a reservation request and our team will confirm your table shortly.</p>
          <div className="reservation-detail"><Clock3 size={18} /><span>Every day, 8:00 AM – 9:00 PM</span></div>
          <div className="reservation-detail"><MapPin size={18} /><span>Dharan, Sunsari, Nepal</span></div>
          <p className="reservation-small">For same-day bookings, please call us directly.</p>
        </aside>
      <form className="form-card reservation-form" onSubmit={handleSubmit}>
        <div className="form-intro"><h2>Plan your visit</h2><p>We can’t wait to see you.</p></div>
        <div className="form-grid">
          <label>Full name<input name="customerName" autoComplete="name" placeholder="Your name" value={form.customerName} onChange={handleChange} required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+977" value={form.phone} onChange={handleChange} required /></label>
          <label>Date<input name="date" type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={handleChange} required /></label>
          <label>Time<input name="time" type="time" min="08:00" max="21:00" value={form.time} onChange={handleChange} required /></label>
          <label>Guests<select name="guests" value={form.guests} onChange={handleChange}>
            <option value="1">1 Guest</option>
            {Array.from({ length: 19 }, (_, index) => index + 2).map((count) => (
              <option value={count} key={count}>{count} Guests</option>
            ))}
          </select></label>
        </div>

        <label className="form-full">Anything we should know?
          <textarea name="message" placeholder="A birthday, a favourite corner, or any special requests…" value={form.message} onChange={handleChange} />
        </label>

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Sending request…" : "Request a reservation"}
        </button>

        {status && <p className={`form-status${status.startsWith("Lovely") ? " success" : " error"}`} role="status">{status}</p>}
      </form>
      </div>
    </main>
  );
}

export default Reservation;