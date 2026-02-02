import FloatingHearts from "./FloatingHearts";

export default function ValentinePage({ name, setStep }) {
  return (
    <div className="screen">
      <FloatingHearts />

      <div className="card">
        <p className="hello-text">Hey {name} 👋</p>

        <h1 className="title">
          Will you be my <br /> Valentine? 💖
        </h1>

        <p className="subtitle">(Choose carefully 😌)</p>

        <div className="button-row">
          <button
            className="yes-btn"
            onClick={() => setStep(6)}   // YES FLOW
          >
            Yes 💕
          </button>

          <button
            className="no-btn"
            onClick={() => setStep(3)}   // NO FLOW
          >
            No 💔
          </button>
        </div>

        <p className="footer-text">
          Made with 💖 for someone special
        </p>
      </div>
    </div>
  );
}
