import "../styles/ourProcess.css";

import p1 from "../assets/process-1.png";
import p2 from "../assets/process-2.png";
import p3 from "../assets/process-3.png";
import p4 from "../assets/process-4.jpg";

export default function OurProcess() {
  return (
    <section className="process-section">
      {/* Header */}
      <div className="process-header">
        <div>
          <h2>OUR PROCESS</h2>
          <div className="process-underline"></div>
        </div>
        <p>From concept to creation, seamlessly.</p>
      </div>

      {/* Cards */}
      <div className="process-grid">
        <ProcessCard
          img={p1}
          step="01"
          title="Discovery & Strategy"
          desc="Understand challenges and design a strategic AI roadmap."
        />

        <ProcessCard
          img={p2}
          step="02"
          title="Design & Prototype"
          desc="Detailed wireframes and interactive prototypes."
        />

        <ProcessCard
          img={p3}
          step="03"
          title="Development & Testing"
          desc="Rigorous testing and continuous collaboration."
        />

        <ProcessCard
          img={p4}
          step="04"
          title="Launch & Growth"
          desc="Deploy and optimize for continued success."
        />
      </div>
    </section>
  );
}

function ProcessCard({ img, step, title, desc }) {
  return (
    <div
      className="process-card"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="process-step">{step}</div>

      <div className="process-overlay">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}
