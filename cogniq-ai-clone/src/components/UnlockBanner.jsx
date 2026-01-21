import "../styles/unlockBanner.css";

export default function UnlockBanner() {
  return (
    <section className="unlock-strip">
      <div className="unlock-strip-inner">
        <div className="unlock-left">
          <div className="unlock-icon">⚡</div>

          <div>
            <h3>Unlock AI Potential</h3>
            <p>Discover how we can transform your operations</p>
          </div>
        </div>

        <button className="unlock-btn">
          Explore Solutions →
        </button>
      </div>
    </section>
  );
}
