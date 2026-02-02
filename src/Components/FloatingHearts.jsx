export default function FloatingHearts() {
  const items = Array.from({ length: 35 });

  return (
    <div className="floating-layer">
      {items.map((_, i) => (
        <span
          key={i}
          className="floating-item"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 3 + Math.random() * 5 + "s", // faster: 3-8s
            fontSize: 16 + Math.random() * 24 + "px",
            animationDelay: Math.random() * 5 + "s",
          }}
        >
          {["💖", "💕", "💗", "💞", "✨", "💓"][i % 6]}
        </span>
      ))}
    </div>
  );
}
