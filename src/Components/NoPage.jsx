export default function NoPage({ step, setStep }) {
  const messages = {
    3: "Are you sure you don't want to be my Valentine? 🥺",
    4: "Last time I'm asking… will you be my Valentine? 💞",
    5: "Your loss 💔"
  };

  return (
    <div className={`page ${step === 5 ? "sad" : ""}`} style={{ textAlign: "center", padding: "50px 20px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "30px", color: "#ff2e63" }}>{messages[step]}</h1>

      {step !== 5 ? (
        <div className="btn-row" style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <button 
            className="btn yes"
            style={{
              backgroundColor: "#ff69b4",
              color: "#fff",
              padding: "12px 25px",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            onClick={() => setStep(6)}
          >
            Yes 💕
          </button>

          <button 
            className="btn no"
            style={{
              backgroundColor: "#ff4d6d",
              color: "#fff",
              padding: "12px 25px",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            onClick={() => setStep(step + 1)}
          >
            No 💔
          </button>
        </div>
      ) : (
        <button
          onClick={() => window.location.reload()}
          style={{
            backgroundColor: "#ff2e63", // bright pink/red
            color: "#fff",
            fontSize: "18px",
            fontWeight: "bold",
            padding: "15px 35px",
            borderRadius: "15px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          🔄 Start Over
        </button>
      )}
    </div>
  );
}
