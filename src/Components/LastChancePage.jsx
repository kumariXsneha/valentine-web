import FloatingHearts from "./FloatingHearts";

export default function LastChancePage({ name, setStep }) {
  return (
    <div className="screen">
      <FloatingHearts />

      <div className="card">
        <div className="emoji-big">💞</div>
        <h1 className="title">Last time I'm asking...</h1>
        <p className="subtitle">Will you be my Valentine? 💕</p>

        <div className="button-column">
          <button className="yes-btn big" onClick={() => setStep(6)}>
            Yes! 💖
          </button>
          <button className="no-btn big" onClick={() => setStep(5)}>
            No 💔
          </button>
        </div>

        {/* BACK BUTTON */}
        <button className="back-btn" onClick={() => setStep(3)}>
          ⬅️ Go Back
        </button>

        <p className="footer-text">Made with 💖 for someone special</p>
      </div>
    </div>
  );
}
