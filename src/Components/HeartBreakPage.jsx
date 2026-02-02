import FloatingHearts from "./FloatingHearts";

export default function HeartbreakPage({ setStep }) {
  return (
    <div className="screen dark">
      <FloatingHearts />

      <div className="card dark-card">
        <div className="emoji-row">😢 💔 🥀 💔</div>

        <h1 className="title light">Your loss</h1>
        <p className="subtitle light">Maybe next time... 😔</p>

        <button className="restart-btn" onClick={() => setStep(1)}>
          Start Over? 🔄
        </button>

        <p className="footer-text light">Made with 💔 for someone special</p>
      </div>
    </div>
  );
}
