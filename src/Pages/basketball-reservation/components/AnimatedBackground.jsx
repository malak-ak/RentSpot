import React from 'react';

const CIRCLES = [
  { size: 320, top: '5%', left: '10%', delay: '0s', duration: '14s' },
  { size: 200, top: '60%', left: '75%', delay: '2s', duration: '18s' },
  { size: 150, top: '30%', left: '85%', delay: '4s', duration: '12s' },
  { size: 260, top: '75%', left: '5%', delay: '1s', duration: '16s' },
  { size: 100, top: '15%', left: '55%', delay: '3s', duration: '10s' },
  { size: 180, top: '50%', left: '40%', delay: '5s', duration: '20s' },
];

const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
    <div className="absolute inset-0" style={{ backgroundColor: 'var(--color-background)' }} />
    {CIRCLES?.map((c, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-animated-circle"
        style={{
          width: c?.size,
          height: c?.size,
          top: c?.top,
          left: c?.left,
          background: `radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(30,58,138,0.06) 70%, transparent 100%)`,
          animationDelay: c?.delay,
          animationDuration: c?.duration,
          opacity: 0.08,
        }}
      />
    ))}
  </div>
);

export default AnimatedBackground;