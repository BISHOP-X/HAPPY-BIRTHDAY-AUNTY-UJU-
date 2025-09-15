import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

const FloatingElements = () => {
  const [hearts, setHearts] = useState<Array<{ id: number; delay: number; left: number }>>([]);
  const [sparkles, setSparkles] = useState<Array<{ id: number; delay: number; left: number; top: number }>>([]);

  useEffect(() => {
    // Generate floating hearts
    const heartElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      left: Math.random() * 100,
    }));
    setHearts(heartElements);

    // Generate sparkles
    const sparkleElements = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      delay: Math.random() * 3,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }));
    setSparkles(sparkleElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Floating Hearts */}
      <div className="floating-hearts">
        {hearts.map((heart) => (
          <Heart
            key={heart.id}
            className="heart w-6 h-6 text-rose fill-current"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <Sparkles
          key={sparkle.id}
          className="sparkle w-4 h-4 text-gold"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}

      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-peach/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-3/4 left-1/2 w-32 h-32 bg-rose/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  );
};

export default FloatingElements;