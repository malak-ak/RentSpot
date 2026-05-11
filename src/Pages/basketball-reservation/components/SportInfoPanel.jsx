import React from "react";
import Image from "components/AppImage";
import Icon from "components/AppIcon";

const FEATURES = {
  basketball: [
    { icon: "Users", text: "Up to 10 players" },
    { icon: "Clock", text: "1–8 hours rental" },
    { icon: "Lightbulb", text: "Floodlit courts" },
    { icon: "ShowerHead", text: "Changing rooms" },
  ],
  volleyball: [
    { icon: "Users", text: "Up to 12 players" },
    { icon: "Clock", text: "1–8 hours rental" },
    { icon: "Wind", text: "Indoor & outdoor" },
    { icon: "ShowerHead", text: "Changing rooms" },
  ],
  padel: [
    { icon: "Users", text: "2–4 players" },
    { icon: "Clock", text: "1–8 hours rental" },
    { icon: "Box", text: "Glass-walled courts" },
    { icon: "ShowerHead", text: "Changing rooms" },
  ],
  football: [
    { icon: "Users", text: "Up to 22 players" },
    { icon: "Clock", text: "1–8 hours rental" },
    { icon: "Lightbulb", text: "Floodlit pitch" },
    { icon: "ShowerHead", text: "Changing rooms" },
  ],
};

const SportInfoPanel = ({ sportKey = "basketball", sportConfig }) => {
  const features = FEATURES?.[sportKey] || FEATURES?.basketball;

  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-2xl" style={{ height: "240px" }}>
        <Image
          src={sportConfig?.image}
          alt={sportConfig?.imageAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div
        className="card-base"
        style={{ padding: "var(--spacing-sm)" }}
      >
        <h3
          className="text-base font-semibold text-foreground mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Court Features
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {features?.map((f) => (
            <div key={f?.text} className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(59,130,246,0.1)" }}
              >
                <Icon name={f?.icon} size={16} color="var(--color-secondary)" strokeWidth={2} />
              </div>
              <span className="text-sm text-slate-300">{f?.text}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className="p-4 rounded-xl flex items-start gap-3"
        style={{
          backgroundColor: "rgba(16,185,129,0.08)",
          border: "1px solid rgba(16,185,129,0.2)",
        }}
      >
        <Icon name="ShieldCheck" size={18} color="var(--color-success)" strokeWidth={2} />
        <div>
          <p className="text-sm font-medium" style={{ color: "var(--color-success)" }}>Secure Booking</p>
          <p className="text-xs text-slate-400 mt-0.5">256-bit SSL encrypted payment processing</p>
        </div>
      </div>
    </div>
  );
};

export default SportInfoPanel;