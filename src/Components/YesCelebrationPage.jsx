import FloatingHearts from "./FloatingHearts";
import { useState } from "react";

export default function YesCelebrationPage({ name }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="screen celebration">
      <FloatingHearts />

      <div className="card">
        <h1 className="title">Awwww 🥰</h1>
        <p className="subtitle">You just made my day 💖</p>

        <div className="emoji-row">😍 🥰 💑 💏 💝</div>

        <p className="subtitle">
          {name}, you've made everything so much brighter! ✨
        </p>
        <br></br>

        {/* Gift section */}
<div
  className={`gift ${open ? "gift-open" : ""}`}
  onClick={() => setOpen(true)}
  style={{
    cursor: "pointer",
    fontSize: open ? "150px" : "50px", // bigger size when clicked
    transition: "all 0.5s ease", // smooth enlarge
    position: "relative",
    margin: "20px auto",
  }}
>
  🎁
  {!open && (
    <span
      style={{
        position: "absolute",
        top: "-40px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#fff",
        padding: "4px 10px",
        borderRadius: "8px",
        fontSize: "16px",
        color: "#ff69b4",
        fontWeight: "bold",
        pointerEvents: "none",
      }}
    >
      Click the GIFT!!
    </span>
  )}
</div>

        {/* Message card */}
        {open && (
          <div className="message-card" style={{ marginTop: "-20px" }}>
            <h2>A Special Message for You</h2>
            <p>
              {name}, you make my heart flutter like a thousand butterflies 🦋
            </p>
            <p>Every moment with you feels like magic ✨</p>
            <p>You're beautiful inside and out 💫</p>
            <p>I adore everything about you 💖</p>
            <p>Here's to endless memories 🥂💕</p>
            <div className="emoji-row">💑 💐 💏</div>
            <p><strong>Forever Yours 💖</strong></p>
          </div>
        )}

        <p className="footer-text">Made with 💖 for someone special</p>
      </div>
    </div>
  );
}
