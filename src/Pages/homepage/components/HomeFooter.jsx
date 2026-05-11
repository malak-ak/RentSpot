import React from "react";
import Icon from "components/AppIcon";

const HomeFooter = () => (
  <footer
    className="px-4 md:px-6 lg:px-8 py-6"
    style={{ borderTop: "1px solid var(--color-border)" }}
  >
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-md flex items-center justify-center"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <Icon name="Zap" size={14} color="#fff" strokeWidth={2.5} />
        </div>
        <span className="font-semibold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
          Sport<span style={{ color: "var(--color-accent)" }}>Venue</span>
        </span>
      </div>
      <p className="text-xs text-slate-500 text-center">
        &copy; {new Date()?.getFullYear()} SportVenue. All rights reserved. Secure booking platform.
      </p>
      <div className="flex items-center gap-1.5">
        <Icon name="Shield" size={14} color="var(--color-success)" strokeWidth={2} />
        <span className="text-xs text-slate-500">Secured &amp; Encrypted</span>
      </div>
    </div>
  </footer>
);

export default HomeFooter;