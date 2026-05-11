import React from "react";
import SportNavigationHeader from "components/ui/SportNavigationHeader";
import AnimatedBackground from "./components/AnimatedBackground";
import HeroSection from "./components/HeroSection";
import SportCardsGrid from "./components/SportCardsGrid";
import CyberSecurityBadge from "./components/CyberSecurityBadge";
import HomeFooter from "./components/HomeFooter";

const Homepage = () => {
  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <AnimatedBackground />
      <div className="relative" style={{ zIndex: 1 }}>
        <SportNavigationHeader />
        <main>
          <HeroSection />
          <SportCardsGrid />
          <CyberSecurityBadge />
        </main>
        <HomeFooter />
      </div>
    </div>
  );
};

export default Homepage;