import "../styles/footer.css";
import { Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Top content */}
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <div className="brand-header">
            
            <span>Cogniq AI</span>
          </div>

          <p className="brand-sub">A Cogniq Labs Division</p>

          <p className="brand-desc">
            Building intelligent AI apps that transform how you interact with
            technology.
          </p>

          <div className="social-icons">
            <div className="icon-box">
              <Instagram size={18} />
            </div>
            <div className="icon-box">
              <Twitter size={18} />
            </div>
            <div className="icon-box">
              <Linkedin size={18} />
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <a>About us</a>
            <a>Our Lab</a>
            <a>News</a>
          </div>

          <div>
            <h4>Services</h4>
            <a>Customer Service AI</a>
            <a>Workflow Automation</a>
            <a>AI Inventory</a>
          </div>

          <div>
            <h4>Products</h4>
            <a>All Products</a>
            <a>JobMail AI</a>
            <a>PostGenius AI</a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom */}
      <div className="footer-bottom">
        <span>© Copyright Cogniq AI. All Rights Reserved.</span>

        <div className="footer-policy">
          <span>Terms of service</span>
          <span>•</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
