import React from 'react';
import AppImage from 'components/AppImage';

const SportHero = ({ imageUrl, imageAlt, quote, accentColor = 'rgba(234,88,12,0.9)' }) => {
  return (
    <div className="w-full flex flex-col items-center mb-8 md:mb-12">
      {/* Hero Image Container */}
      <div
        className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden"
        style={{
          height: '280px',
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)`,
        }}
      >
        <AppImage
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for depth */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 100%)',
          }}
        />
        {/* Sport accent glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 60px ${accentColor?.replace('0.9', '0.15')}`,
          }}
        />
      </div>
      {/* Motivational Quote */}
      <div className="mt-6 text-center px-4 max-w-xl mx-auto">
        <div
          className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            backgroundColor: accentColor?.replace('0.9', '0.15'),
            color: accentColor,
            border: `1px solid ${accentColor?.replace('0.9', '0.3')}`,
            fontFamily: 'var(--font-caption)',
          }}
        >
          Get Pumped
        </div>
        <blockquote
          className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight"
          style={{
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 20px rgba(0,0,0,0.4)',
          }}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div
          className="mt-4 w-16 h-0.5 mx-auto rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    </div>
  );
};

export default SportHero;
