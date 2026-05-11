import React from 'react';
import Icon from 'components/AppIcon';

const BADGES = [
  { icon: 'Shield', label: '256-bit SSL', sub: 'Encryption' },
  { icon: 'Lock', label: 'PCI DSS', sub: 'Compliant' },
  { icon: 'Eye', label: 'Fraud', sub: 'Detection' },
  { icon: 'RefreshCw', label: 'Secure', sub: 'Processing' },
];

const SecurityBadge = () => (
  <div
    className="rounded-xl p-4 md:p-5"
    style={{
      background: 'linear-gradient(135deg, rgba(30,58,138,0.3), rgba(15,23,42,0.5))',
      border: '1px solid rgba(59,130,246,0.2)',
    }}
  >
    <div className="flex items-center gap-2 mb-4">
      <Icon name="ShieldCheck" size={18} color="var(--color-success)" strokeWidth={2} />
      <span className="font-semibold text-sm" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-heading)' }}>
        Cybersecurity Assurance
      </span>
      <span
        className="ml-auto px-2 py-0.5 rounded-full text-xs font-medium"
        style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}
      >
        Active
      </span>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {BADGES?.map(({ icon, label, sub }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-1.5 p-3 rounded-lg text-center"
          style={{ backgroundColor: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'rgba(16,185,129,0.15)' }}
          >
            <Icon name={icon} size={15} color="var(--color-success)" strokeWidth={2} />
          </div>
          <p className="text-xs font-semibold leading-tight" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>
            {label}
          </p>
          <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            {sub}
          </p>
        </div>
      ))}
    </div>
    <p className="text-xs mt-3 text-center" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
      Your payment data is protected with bank-grade security. We never store your full card details.
    </p>
  </div>
);

export default SecurityBadge;