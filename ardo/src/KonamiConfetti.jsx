import { useMemo } from "react";

const CONFETTI_EMOJI = ["⚽", "🚂", "🎮", "✨", "🏆"];

export function ConfettiBurst({ active, language }) {
  const pieces = useMemo(() => {
    if (!active) return [];
    return Array.from({ length: 26 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      duration: 2.4 + Math.random() * 1.6,
      delay: Math.random() * 0.5,
      emoji: CONFETTI_EMOJI[index % CONFETTI_EMOJI.length],
      rotate: Math.random() * 360,
    }));
  }, [active]);

  if (!active) return null;

  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
            transform: `rotate(${piece.rotate}deg)`,
          }}
        >
          {piece.emoji}
        </span>
      ))}
      <div className="confetti-message">
        {language === "tr" ? "🎮 Gizli kod bulundu!" : "🎮 Secret code unlocked!"}
      </div>
    </div>
  );
}
