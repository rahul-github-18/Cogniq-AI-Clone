import "../styles/about.css";
import robot from "../assets/about-robot.png";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-wrapper">
        {/* Left vertical gradient bar */}
        <div className="about-bar"></div>

        {/* Image */}
        <div className="about-image">
          <img src={robot} alt="AI Robot Hand" />
        </div>

        {/* Content */}
        <div className="about-content">
          <span className="about-badge">ABOUT US</span>

          <h2>
            Engineering Trust. <span>Delivering Intelligence.</span>
          </h2>

          <h3>At Cogniq AI</h3>

          <p>
            we don't just develop features, we build{" "}
            <span className="highlight">full-scale</span> AI systems designed
            for clarity, transparency, and long-term growth. From startups to
            enterprises, we partner with teams that want to innovate without
            compromising on <span className="highlight">quality</span>.
          </p>

          <button className="about-btn">
            Know more about Us <span>↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
