import FloatingHearts from "./FloatingHearts";

export default function NamePage({ setName, setStep }) {
  return (
    <div className="screen">
      <FloatingHearts />

      <div className="card">
        <h1 className="title">Let’s go!! 💕</h1>
        <p className="subtitle">Enter your Pretty name ✨</p>

        <input
          className="name-input"
          placeholder="Hello Beautiful!!"
          onChange={(e) => setName(e.target.value)}
        />

        <button className="enter-btn" onClick={() => setStep(2)}>
          Enter 💌
        </button>

        <p className="footer-text">
          Made with 💖 for someone special
        </p>
      </div>
    </div>
  );
}




