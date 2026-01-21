import "../styles/cta.css";
import ctaBg from "../assets/cta-bg.png";

export default function CTA() {
  return (
    <section className="cta-wrapper">
      <div
        className="cta-card"
        style={{ backgroundImage: `url(${ctaBg})` }}
      >
        <div className="cta-overlay">
          <h2>Ready to transform Your Workflow?</h2>

          <p>
            Let's build a clear, actionable roadmap to solve your biggest
            operational challenges with AI
          </p>

          <button className="cta-btn">
            Book a Strategy Call →
          </button>
        </div>
      </div>
    </section>
  );
}
