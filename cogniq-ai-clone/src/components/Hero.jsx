import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Floating icons */}
      <div className="floating-icon left">
        💡
      </div>
      <div className="floating-icon right">
        🎯
      </div>
      <div className="floating-icon bottom">
        ✨
      </div>

      <div className="hero-content">
        <h1>
          Building <span className="highlight">Intelligent</span>, scalable AI
          <br />
          solutions for the <span className="highlight">Next</span>
          <br />
          Generation
        </h1>

        <p>
          Your premier AI & Software engineering partner – transforming ideas
          into reliable, high-performance products.
        </p>

        <div className="hero-buttons">
          <button className="btn-outline">Explore our services</button>
          <button className="btn-primary">Book a Strategy Call</button>
        </div>
      </div>
    </section>
  );
}
