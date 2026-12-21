import { Link } from "react-router-dom";
import { Camera, Coffee } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h2><Coffee size={24} /> Cozy Cup</h2>
        <p>Your little pause in the middle of it all.</p>
        <p>Thoughtful coffee and good company in Dharan.</p>
        <div className="footer-social"><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Cozy Cup on Instagram"><Camera size={17} /></a></div>
        
      </div>

      <div>
        <h3>Find your way</h3>
        <Link to="/">Home</Link>
        <Link to="/about">Our story</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/reservation">Reservation</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div>
        <h3>Come on in</h3>
        <p>Dharan, Sunsari, Nepal</p>
        <p>Every day · 8:00 AM – 9:00 PM</p>
        <a href="tel:+9779817705010">+977 9817705010</a>
        <Link to="/admin/login" className="staff-link">Staff sign in</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Cozy Cup. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;