import React from "react";

const circles = [
  { size: 320, top: "5%", left: "10%", delay: "0s", duration: "14s" },
  { size: 200, top: "60%", left: "75%", delay: "2s", duration: "18s" },
  { size: 260, top: "30%", left: "55%", delay: "4s", duration: "12s" },
  { size: 150, top: "75%", left: "20%", delay: "1s", duration: "16s" },
  { size: 400, top: "-5%", left: "80%", delay: "3s", duration: "20s" },
  { size: 180, top: "50%", left: "40%", delay: "5s", duration: "15s" },
  { size: 100, top: "85%", left: "60%", delay: "0.5s", duration: "11s" },
];

const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
    {circles?.map((c, i) => (
      <div
        key={i}
        className="absolute rounded-full"
        style={{
          width: c?.size,
          height: c?.size,
          top: c?.top,
          left: c?.left,
          background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(30,58,138,0.06) 70%, transparent 100%)",
          border: "1px solid rgba(59,130,246,0.08)",
          animation: `floatCircle ${c?.duration} ease-in-out infinite`,
          animationDelay: c?.delay,
        }}
      />
    ))}
  </div>
);

export default AnimatedBackground;