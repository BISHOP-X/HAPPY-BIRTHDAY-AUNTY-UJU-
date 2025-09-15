import React, { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  color: string;
  shape: string;
}

const ConfettiEffect = () => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = ['bg-gold', 'bg-rose', 'bg-peach', 'bg-primary'];
    const shapes = ['w-3 h-3', 'w-2 h-4', 'w-4 h-2', 'w-3 h-3 rounded-full'];
    
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }));
    
    setConfetti(pieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className={`confetti ${piece.color} ${piece.shape} absolute`}
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default ConfettiEffect;