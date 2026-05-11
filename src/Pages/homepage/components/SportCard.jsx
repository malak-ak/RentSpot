import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Image from "components/AppImage";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const SportCard = ({ sport, index }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-base flex flex-col overflow-hidden group cursor-pointer"
      onClick={() => navigate(sport?.route)}
      style={{ minHeight: "360px" }}
    >
      <div className="relative overflow-hidden rounded-lg" style={{ height: "200px" }}>
        <Image
          src={sport?.image}
          alt={sport?.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(15,23,42,0.8) 0%, transparent 60%)" }}
        />
        <div
          className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: sport?.accentColor, boxShadow: `0 0 12px ${sport?.accentColor}60` }}
        >
          <Icon name={sport?.icon} size={18} color="#fff" strokeWidth={2.5} />
        </div>
        <div className="absolute bottom-3 left-3">
          <span
            className="text-xs font-medium px-2 py-1 rounded-full"
            style={{ backgroundColor: "rgba(15,23,42,0.7)", color: "var(--color-accent)", border: "1px solid rgba(245,158,11,0.3)" }}
          >
            {sport?.priceLabel}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-1 pt-4">
        <h3
          className="text-lg md:text-xl font-semibold text-foreground mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {sport?.name}
        </h3>
        <p className="text-sm text-slate-400 flex-1 line-clamp-3" style={{ fontFamily: "var(--font-body)" }}>
          {sport?.description}
        </p>
        <div className="mt-4">
          <Button
            variant="default"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={16}
            onClick={(e) => { e?.stopPropagation(); navigate(sport?.route); }}
          >
            Book {sport?.name}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default SportCard;