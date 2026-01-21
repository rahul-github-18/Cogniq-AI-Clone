import "../styles/navbar.css";
import logo from "../assets/logo.svg";

export default function Navbar() {
  return (
    <header className="navbar">
      {/* Left: Logo only */}
      <div className="navbar-left">
        <img src={logo} alt="Cogniq AI Logo" className="navbar-logo" />
      </div>

      {/* Center: Links */}
      <nav className="navbar-center">
        <a className="active">Home</a>
        <a>About Us</a>
        <a>Services</a>
        <a>Our Lab</a>
        <a>News</a>
      </nav>

      {/* Right: Button */}
      <div className="navbar-right">
        <button className="contact-btn">Contact Us</button>
      </div>
    </header>
  );
}
