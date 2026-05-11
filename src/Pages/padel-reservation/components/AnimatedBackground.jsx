import React from 'react';

const CIRCLES = [
  { size: 310, top: '6%', left: '8%', delay: '0s', duration: '16s' },
  { size: 210, top: '58%', left: '72%', delay: '2s', duration: '20s' },
  { size: 155, top: '28%', left: '82%', delay: '4.5s', duration: '13s' },
  { size: 255, top: '72%', left: '6%', delay: '1s', duration: '18s' },
  { size: 105, top: '16%', left: '52%', delay: '3.5s', duration: '11s' },
  { size: 185, top: '48%', left: '38%', delay: '5s', duration: '22s' },
];

const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
    <div className="absolute inset-0" style={{ backgroundColor: 'var(--color-background)' }} />
    {CIRCLES?.map((c, i) => (
      <div
        key={i}
        className="absolute rounded-full"
        style={{
          width: c?.size,
          height: c?.size,
          top: c?.top,
          left: c?.left,
          background: `radial-gradient(circle, rgba(20,184,166,0.1) 0%, rgba(30,58,138,0.06) 70%, transparent 100%)`,
          animationDelay: c?.delay,
          animationDuration: c?.duration,
          opacity: 0.09,
        }}
      />
    ))}
  </div>
);

export default AnimatedBackground;
