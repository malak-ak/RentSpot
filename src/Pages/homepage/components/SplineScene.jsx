import React, { useState } from "react";
import Spline from "@splinetool/react-spline";
import Icon from "components/AppIcon";

const SplineScene = () => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className="relative w-full mx-auto rounded-2xl overflow-hidden"
      style={{
        height: "420px",
        maxWidth: "900px",
        background: "linear-gradient(135deg, rgba(30,58,138,0.3) 0%, rgba(15,23,42,0.8) 100%)",
        border: "1px solid rgba(59,130,246,0.2)",
        boxShadow: "0 8px 32px rgba(30,58,138,0.3)",
      }}
    >
      {!loaded && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div
            className="w-12 h-12 rounded-full border-2 border-blue-500 border-t-transparent"
            style={{ animation: "spin 1s linear infinite" }}
          />
          <p className="text-slate-400 text-sm font-caption">Loading 3D Scene...</p>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <Icon name="Box" size={48} color="rgba(59,130,246,0.4)" />
          <p className="text-slate-400 text-sm">3D Scene Preview</p>
        </div>
      )}
      {!error && (
        <Spline
          scene="https://prod.spline.design/Q80TEVqs2g7VqaMS/scene.splinecode"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{ width: "100%", height: "100%", opacity: loaded ? 1 : 0, transition: "opacity 0.5s" }}
        />
      )}
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
};

export default SplineScene;