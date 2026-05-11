import React from "react";
import { motion } from "framer-motion";
import SplineScene from "./SplineScene";

const HeroSection = () => (
  <section className="relative flex flex-col items-center text-center px-4 md:px-6 lg:px-8 pt-8 pb-12">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full"
    >
      <SplineScene />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="mt-10 max-w-3xl mx-auto"
    >
      <h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
        style={{ fontFamily: "var(--font-heading)", color: "var(--color-foreground)" }}
      >
        Experience your first{" "}
        <span style={{ color: "var(--color-accent)" }}>padel tennis</span>{" "}
        with us
      </h1>
      <p className="mt-4 text-base md:text-lg text-slate-400 max-w-xl mx-auto" style={{ fontFamily: "var(--font-body)" }}>
        Book premium sports courts by the hour — Basketball, Volleyball, Padel &amp; Football. Instant confirmation, zero hassle.
      </p>
    </motion.div>
  </section>
);

export default HeroSection;