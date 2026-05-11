import React from 'react';

const CIRCLES = [
  { size: 300, top: '8%', left: '12%', delay: '0s', duration: '15s' },
  { size: 220, top: '55%', left: '70%', delay: '2.5s', duration: '19s' },
  { size: 160, top: '25%', left: '80%', delay: '4s', duration: '13s' },
  { size: 270, top: '70%', left: '8%', delay: '1.5s', duration: '17s' },
  { size: 110, top: '18%', left: '50%', delay: '3s', duration: '11s' },
  { size: 190, top: '45%', left: '35%', delay: '5.5s', duration: '21s' },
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
          background: `radial-gradient(circle, rgba(234,88,12,0.1) 0%, rgba(30,58,138,0.06) 70%, transparent 100%)`,
          animationDelay: c?.delay,
          animationDuration: c?.duration,
          opacity: 0.09,
        }}
      />
    ))}
  </div>
);

export default AnimatedBackground;
