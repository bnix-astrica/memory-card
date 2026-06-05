import { useState, useEffect, useCallback } from "react";

const CARDS = [
  { id: 1, name: "Mercury", emoji: "☿", fact: "Closest to the Sun", color: "#b5b5b5" },
  { id: 2, name: "Venus", emoji: "♀", fact: "Hottest planet", color: "#e8cda0" },
  { id: 3, name: "Earth", emoji: "🌍", fact: "Our blue marble", color: "#4fc3f7" },
  { id: 4, name: "Mars", emoji: "♂", fact: "The Red Planet", color: "#ef5350" },
  { id: 5, name: "Jupiter", emoji: "♃", fact: "Largest planet", color: "#ffb74d" },
  { id: 6, name: "Saturn", emoji: "♄", fact: "Lord of the rings", color: "#ffd54f" },
  { id: 7, name: "Uranus", emoji: "♅", fact: "Rotates sideways", color: "#80deea" },
  { id: 8, name: "Neptune", emoji: "♆", fact: "Windiest planet", color: "#5c6bc0" },
  { id: 9, name: "Pluto", emoji: "⬡", fact: "Dwarf planet", color: "#ce93d8" },
  { id: 10, name: "Sun", emoji: "☀", fact: "Our star", color: "#ffee58" },
  { id: 11, name: "Moon", emoji: "☽", fact: "Earth's satellite", color: "#cfd8dc" },
  { id: 12, name: "Comet", emoji: "☄", fact: "Ice & dust trail", color: "#a5d6a7" },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function StarField() {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    dur: Math.random() * 3 + 2,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: 0.6,
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function Card({ card, onClick, animKey }) {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(true);
    setTimeout(() => {
      onClick(card.id);
      setFlipped(false);
    }, 300);
  };

  return (
    <div
      key={animKey}
      onClick={handleClick}
      style={{
        cursor: "pointer",
        perspective: "600px",
        animation: "cardEntrance 0.5s ease forwards",
      }}
    >
      <div
        style={{
          transform: flipped ? "rotateY(90deg)" : "rotateY(0deg)",
          transition: "transform 0.25s ease",
          background: "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
          border: `1px solid ${card.color}44`,
          borderRadius: 20,
          padding: "24px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          backdropFilter: "blur(12px)",
          boxShadow: `0 0 20px ${card.color}22, 0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)`,
          minHeight: 160,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow orb */}
        <div style={{
          position: "absolute",
          top: -30,
          right: -30,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: card.color,
          opacity: 0.12,
          filter: "blur(20px)",
        }} />

        <div style={{
          fontSize: 48,
          lineHeight: 1,
          filter: `drop-shadow(0 0 12px ${card.color}88)`,
          fontFamily: "serif",
        }}>
          {card.emoji}
        </div>

        <div style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: card.color,
          textTransform: "uppercase",
          textShadow: `0 0 10px ${card.color}66`,
        }}>
          {card.name}
        </div>

        <div style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 11,
          color: "rgba(255,255,255,0.45)",
          letterSpacing: "0.06em",
          textAlign: "center",
        }}>
          {card.fact}
        </div>
      </div>
    </div>
  );
}

function Scoreboard({ score, best, streak }) {
  return (
    <div style={{
      display: "flex",
      gap: 16,
      justifyContent: "center",
      flexWrap: "wrap",
      marginBottom: 40,
    }}>
      {[
        { label: "Score", value: score, icon: "◈", color: "#80deea" },
        { label: "Best", value: best, icon: "✦", color: "#ffd54f" },
        { label: "Streak", value: streak, icon: "⚡", color: "#ce93d8" },
      ].map(({ label, value, icon, color }) => (
        <div key={label} style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${color}33`,
          borderRadius: 16,
          padding: "16px 28px",
          textAlign: "center",
          backdropFilter: "blur(10px)",
          boxShadow: `0 0 16px ${color}11`,
          minWidth: 110,
        }}>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 28,
            fontWeight: 900,
            color,
            textShadow: `0 0 12px ${color}88`,
            lineHeight: 1,
          }}>
            {value}
          </div>
          <div style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 10,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.35)",
            textTransform: "uppercase",
            marginTop: 4,
          }}>
            {icon} {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function Toast({ message, type }) {
  if (!message) return null;
  const isWin = type === "win";
  return (
    <div style={{
      position: "fixed",
      top: 20,
      left: "50%",
      transform: "translateX(-50%)",
      background: isWin ? "rgba(129,212,200,0.15)" : "rgba(239,83,80,0.15)",
      border: `1px solid ${isWin ? "#80cbc488" : "#ef535088"}`,
      borderRadius: 50,
      padding: "10px 28px",
      fontFamily: "'Cinzel', serif",
      fontSize: 13,
      letterSpacing: "0.12em",
      color: isWin ? "#80cbc4" : "#ef9a9a",
      backdropFilter: "blur(16px)",
      zIndex: 100,
      animation: "toastIn 0.3s ease",
      whiteSpace: "nowrap",
      boxShadow: `0 4px 24px ${isWin ? "#80cbc433" : "#ef535033"}`,
    }}>
      {message}
    </div>
  );
}

export default function MemoryGame() {
  const [cards, setCards] = useState(() => shuffle(CARDS));
  const [clicked, setClicked] = useState(new Set());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [streak, setStreak] = useState(0);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [animKey, setAnimKey] = useState(0);

  const showToast = useCallback((message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 1800);
  }, []);

  const reshuffleCards = useCallback(() => {
    setCards(shuffle(CARDS));
    setAnimKey((k) => k + 1);
  }, []);

  // Shuffle on mount (lifecycle)
  useEffect(() => {
    reshuffleCards();
  }, []);

  const handleCardClick = useCallback((id) => {
    if (clicked.has(id)) {
      // Wrong — already clicked
      const newBest = Math.max(score, best);
      setBest(newBest);
      setScore(0);
      setStreak(0);
      setClicked(new Set());
      showToast("☠ Already chosen — back to the void!", "lose");
      setTimeout(() => reshuffleCards(), 400);
    } else {
      const newClicked = new Set(clicked).add(id);
      const newScore = score + 1;
      const newStreak = streak + 1;
      setClicked(newClicked);
      setScore(newScore);
      setStreak(newStreak);

      if (newScore > best) setBest(newScore);

      if (newClicked.size === CARDS.length) {
        showToast("✦ Perfect memory! You conquered the cosmos!", "win");
        setClicked(new Set());
        setScore(0);
        setStreak(0);
      } else {
        showToast(`✓ +1  ·  ${CARDS.length - newClicked.size} remaining`, "win");
      }

      reshuffleCards();
    }
  }, [clicked, score, best, streak, reshuffleCards, showToast]);

  const resetGame = () => {
    setClicked(new Set());
    setScore(0);
    setStreak(0);
    reshuffleCards();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Raleway:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #050810; }
        @keyframes twinkle { from { opacity: 0.2; } to { opacity: 0.9; } }
        @keyframes cardEntrance {
          from { opacity: 0; transform: translateY(24px) scale(0.93); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-12px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes titlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.75; }
        }
      `}</style>

      <StarField />
      <Toast message={toast.message} type={toast.type} />

      <div style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        padding: "40px 20px 60px",
        maxWidth: 1100,
        margin: "0 auto",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 900,
            letterSpacing: "0.18em",
            background: "linear-gradient(135deg, #80deea 0%, #ce93d8 50%, #ffd54f 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "titlePulse 4s ease-in-out infinite",
            textTransform: "uppercase",
            marginBottom: 8,
          }}>
            Cosmic Memory
          </div>
          <div style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 13,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.3)",
            textTransform: "uppercase",
          }}>
            Click each card once · Don't repeat
          </div>
        </div>

        {/* Scoreboard */}
        <Scoreboard score={score} best={best} streak={streak} />

        {/* Progress bar */}
        <div style={{
          maxWidth: 500,
          margin: "0 auto 36px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: 8,
          height: 4,
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${(score / CARDS.length) * 100}%`,
            background: "linear-gradient(90deg, #80deea, #ce93d8)",
            borderRadius: 8,
            transition: "width 0.5s ease",
            boxShadow: "0 0 10px #80deea88",
          }} />
        </div>

        {/* Cards Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 16,
          marginBottom: 40,
        }}>
          {cards.map((card) => (
            <Card
              key={`${card.id}-${animKey}`}
              card={card}
              onClick={handleCardClick}
              animKey={animKey}
            />
          ))}
        </div>

        {/* Reset */}
        <div style={{ textAlign: "center" }}>
          <button
            onClick={resetGame}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "rgba(255,255,255,0.3)",
              background: "none",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 50,
              padding: "8px 24px",
              cursor: "pointer",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.target.style.color = "rgba(255,255,255,0.7)";
              e.target.style.borderColor = "rgba(255,255,255,0.3)";
            }}
            onMouseOut={(e) => {
              e.target.style.color = "rgba(255,255,255,0.3)";
              e.target.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            ↺ Reset Game
          </button>
        </div>
      </div>
    </>
  );
}
