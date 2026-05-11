import React from 'react';
import Icon from 'components/AppIcon';

const PricingDisplay = ({ hours, hourlyRate, total }) => {
  return (
    <div
      className="rounded-xl p-4 md:p-6"
      style={{
        background: 'linear-gradient(135deg, rgba(21,128,61,0.4) 0%, rgba(34,197,94,0.12) 100%)',
        border: '1px solid rgba(34,197,94,0.3)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: 'rgba(34,197,94,0.85)', flexShrink: 0 }}
        >
          <Icon name="DollarSign" size={16} color="#000" strokeWidth={2.5} />
        </div>
        <h3
          className="font-heading font-semibold text-base md:text-lg text-white"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Pricing Summary
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="font-caption text-sm" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            Rate per hour
          </span>
          <span className="font-data font-medium text-white" style={{ fontFamily: 'var(--font-data)' }}>
            {hourlyRate} DH / hr
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-caption text-sm" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            Hours selected
          </span>
          <span className="font-data font-medium text-white" style={{ fontFamily: 'var(--font-data)' }}>
            {hours || 0} hr{hours !== 1 ? 's' : ''}
          </span>
        </div>
        <div
          className="flex justify-between items-center pt-3"
          style={{ borderTop: '1px solid rgba(34,197,94,0.3)' }}
        >
          <span className="font-caption font-semibold text-white" style={{ fontFamily: 'var(--font-caption)' }}>
            Total Cost
          </span>
          <span
            className="font-data font-bold text-xl md:text-2xl"
            style={{ color: 'rgba(34,197,94,0.95)', fontFamily: 'var(--font-data)' }}
          >
            {total} DH
          </span>
        </div>
      </div>

      <div
        className="mt-4 flex items-center gap-2 p-3 rounded-lg"
        style={{ backgroundColor: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
      >
        <Icon name="Info" size={14} color="var(--color-success)" strokeWidth={2} />
        <span className="font-caption text-xs" style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}>
          Price is 0 DH per hour per game — Free introductory offer!
        </span>
      </div>
    </div>
  );
};

export default PricingDisplay;
