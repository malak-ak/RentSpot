import React from 'react';
import Icon from 'components/AppIcon';

const SecurityBadge = () => (
  <div
    className="flex flex-wrap items-center gap-3 p-3 md:p-4 rounded-xl"
    style={{
      backgroundColor: 'rgba(16,185,129,0.07)',
      border: '1px solid rgba(16,185,129,0.2)',
    }}
  >
    <div className="flex items-center gap-2">
      <Icon name="ShieldCheck" size={18} color="var(--color-success)" strokeWidth={2} />
      <span className="font-caption text-xs font-semibold" style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}>
        Secure Booking
      </span>
    </div>
    <div className="flex items-center gap-2">
      <Icon name="Lock" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
      <span className="font-caption text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
        256-bit SSL Encrypted
      </span>
    </div>
    <div className="flex items-center gap-2">
      <Icon name="CreditCard" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
      <span className="font-caption text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
        PCI DSS Compliant
      </span>
    </div>
  </div>
);

export default SecurityBadge;
