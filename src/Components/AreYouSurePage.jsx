import FloatingHearts from "./FloatingHearts";

export default function AreYouSurePage({ setStep }) {
  return (
    <div className="screen">
      <FloatingHearts />

      <div className="card">
        <div className="emoji-big">🥺</div>

        <h1 className="title">
          Are you sure you don't want <br /> to be my Valentine?
        </h1>

        <div className="button-column">
          <button className="no-btn big" onClick={() => setStep(4)}>
            Yes, I'm sure
          </button>

          <button className="yes-btn big" onClick={() => setStep(6)}>
            No, I changed my mind! 💖
          </button>
        </div>

        <p className="footer-text">Made with 💖 for someone special</p>
      </div>
    </div>
  );
}
