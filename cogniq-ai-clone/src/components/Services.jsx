import "../styles/services.css";

export default function Services() {
  return (
    <section className="services-section">
      {/* Header */}
      <div className="services-header">
        <h2>OUR SERVICES</h2>
        <div className="services-underline"></div>
        <p>
          Solve your biggest challenges with end-to-end AI solutions.
        </p>
      </div>

      {/* Cards */}
      <div className="services-grid">
        <ServiceCard
          icon="🤖"
          title="AI-Powered Customer Service"
          desc="Automate 80% of routine queries and turn your support center into a revenue driver."
        />

        <ServiceCard
          icon="📅"
          title="Automated Scheduling & Operations"
          desc="Eliminate no-shows and recover thousands in lost revenue with intelligent automation."
        />

        <ServiceCard
          icon="📊"
          title="Intelligent Inventory Management"
          desc="Prevent stockouts and make data-driven decisions with predictive forecasting."
        />

        <ServiceCard
          icon="🧩"
          title="Micro Tools & Extensions"
          desc="Lightweight tools powered by AI to boost productivity."
        />
      </div>

      {/* Footer link */}
      <div className="services-footer">
        <a href="#">
          View all Services <span>→</span>
        </a>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc }) {
  return (
    <div className="service-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
