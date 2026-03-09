"use client";
import { useEffect, useState } from "react";

// =====================================================================
// 🎛️ НАСТРОЙКИ ЗА GLOW ЕФЕКТИТЕ
// =====================================================================
const GLOW_SPOTS = [
  // 1. Голямо петно горе вляво
  { top: "-10%", left: "-10%", size: "600px", opacity: 0.4 },
  
  // 2. Петно долу вдясно
  { top: "60%", left: "80%", size: "500px", opacity: 0.3 },
  
  // 3. Малко по-централно петно (можеш да добавяш колкото искаш)
  { top: "30%", left: "40%", size: "400px", opacity: 0.2 },
];

const GLOW_COLOR = "#0000EE"; // Твоят син цвят

const GridBackground = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const spawnStar = () => {
      const randomLineIndex = Math.floor(Math.random() * 4);
      
      const newStar = {
        id: Date.now(),
        lineIndex: randomLineIndex,
      };

      setStars((prev) => [...prev, newStar]);

      setTimeout(() => {
        setStars((prev) => prev.filter((s) => s.id !== newStar.id));
      }, 2000);

      const randomDelay = Math.random() * 2500 + 500; 
      setTimeout(spawnStar, randomDelay);
    };

    const initialTimeout = setTimeout(spawnStar, 1000);
    return () => clearTimeout(initialTimeout);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none w-full h-full bg-white overflow-hidden">
      
      {/* =========================================================
          ✨ GLOW ЕФЕКТИ (СЛОЙ 1: НАЙ-ОТЗАД)
      ========================================================= */}
      {GLOW_SPOTS.map((spot, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: spot.top,
            left: spot.left,
            width: spot.size,
            height: spot.size,
            opacity: spot.opacity,
            // Използваме радиaлен градиент за по-меко преливане
            background: `radial-gradient(circle, ${GLOW_COLOR} 0%, rgba(0,0,0,0) 70%)`,
            // Добавяме и blur за всеки случай, за да е супер мазно
            filter: "blur(60px)",
            zIndex: 0, // Най-отзад
            transform: "translate(-50%, -50%)", // Центрираме спрямо координатите
          }}
        />
      ))}


      {/* Анимация за падащите звезди */}
      <style jsx>{`
        @keyframes drop {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .shooting-star {
          position: absolute;
          width: 2px;
          height: 150px;
          right: -1px;
          background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5), transparent);
          animation: drop 2s linear forwards;
          z-index: 10;
        }
      `}</style>

      {/* =========================================================
          ГРИД СИСТЕМА (СЛОЙ 2: ПРЕД GLOW-A)
      ========================================================= */}
      <div className="relative w-full h-full grid grid-cols-5 z-10">
        
        {/* Генерираме 4-те колони с линии */}
        {[0, 1, 2, 3].map((colIndex) => (
          <div key={colIndex} className="relative border-r border-black/10 h-full">
            {stars
              .filter((star) => star.lineIndex === colIndex)
              .map((star) => (
                <div key={star.id} className="shooting-star" />
              ))}
          </div>
        ))}

        {/* Колона 5 */}
        <div className="h-full"></div>
      </div>
    </div>
  );
};

export default GridBackground;