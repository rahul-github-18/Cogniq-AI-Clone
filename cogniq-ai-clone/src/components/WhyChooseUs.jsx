import "../styles/whyChooseUs.css";
import {
  ShieldCheck,
  Scaling,
  BrainCircuit,
  MousePointerClick
} from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      {/* Left text */}
      <div className="why-left">
        <h2>WHY CHOOSE US</h2>
        <div className="why-underline"></div>
        <p>
          Passion for precision, commitment to <br />
          quality.
        </p>
      </div>

      {/* Right cards */}
      <div className="why-right">
        <div className="why-card">
          <div className="why-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3>High-Trust Engineering</h3>
            <p>
              Research-backed methods with transparent communication.
            </p>
          </div>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <Scaling size={22} />
          </div>
          <div>
            <h3>Built for Scale</h3>
            <p>Your product grows without breaking.</p>
          </div>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <BrainCircuit size={22} />
          </div>
          <div>
            <h3>Gen AI Expertise</h3>
            <p>
              Deep experience with LLMs and custom AI.
            </p>
          </div>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <MousePointerClick size={22} />
          </div>
          <div>
            <h3>User-Centered Design</h3>
            <p>
              Every feature is intuitive and purposeful.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
