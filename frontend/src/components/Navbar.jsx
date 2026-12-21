import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-mark"><Coffee size={21} /></span>
        <span>Cozy Cup<small>CAFÉ · DHARAN</small></span>
      </Link>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={21} /> : <MenuIcon size={21} />}
      </button>

      <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
        <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setMenuOpen(false)}>Our story</NavLink>
        <NavLink to="/menu" onClick={() => setMenuOpen(false)}>Menu</NavLink>
        <NavLink to="/reservation" onClick={() => setMenuOpen(false)}>Reservations</NavLink>
        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        <Link
          to="/admin/login"
          className="staff-nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Staff sign in
        </Link>
      </div>

      <Link to="/reservation" className="btn navbar-cta">
        Find your table
      </Link>
    </nav>
  );
}

export default Navbar;