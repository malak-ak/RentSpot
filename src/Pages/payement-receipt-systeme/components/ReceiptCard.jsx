import React from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';

const ReceiptCard = ({ receipt, onClose, onPrint }) => {
  if (!receipt) return null;

  const rows = [
    { label: 'Booking ID', value: receipt?.bookingId, icon: 'Hash' },
    { label: 'Transaction ID', value: receipt?.transactionId, icon: 'CreditCard' },
    { label: 'Sport', value: receipt?.sport, icon: 'Trophy' },
    { label: 'Venue', value: receipt?.venue, icon: 'MapPin' },
    { label: 'Date', value: receipt?.date, icon: 'Calendar' },
    { label: 'Time', value: receipt?.time, icon: 'Clock' },
    { label: 'Reserver', value: receipt?.reserverName, icon: 'User' },
    { label: 'Contact', value: receipt?.contact, icon: 'Phone' },
    { label: 'Card', value: `•••• •••• •••• ${receipt?.last4}`, icon: 'Lock' },
  ];

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Success Banner */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl mb-5"
        style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))',
          border: '1px solid rgba(16,185,129,0.3)',
        }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'rgba(16,185,129,0.2)' }}
        >
          <Icon name="CheckCircle" size={22} color="var(--color-success)" strokeWidth={2} />
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: 'var(--color-success)', fontFamily: 'var(--font-heading)' }}>
            Payment Successful!
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            Confirmation sent to {receipt?.email}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 px-2 py-1 rounded-md" style={{ backgroundColor: 'rgba(16,185,129,0.1)' }}>
          <Icon name="Shield" size={12} color="var(--color-success)" strokeWidth={2} />
          <span className="text-xs font-medium" style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}>Secured</span>
        </div>
      </div>
      {/* Receipt Card */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          border: '1px solid rgba(59,130,246,0.25)',
          background: 'linear-gradient(180deg, var(--color-surface-2) 0%, var(--color-surface-1) 100%)',
          boxShadow: '0 8px 32px rgba(30,58,138,0.3)',
        }}
      >
        {/* Card Header */}
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary) 0%, #1d4ed8 100%)',
            borderBottom: '1px solid rgba(59,130,246,0.2)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <Icon name="Zap" size={18} color="#FFFFFF" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-bold text-white text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                Sport<span style={{ color: 'var(--color-accent)' }}>Venue</span>
              </p>
              <p className="text-xs text-blue-200" style={{ fontFamily: 'var(--font-caption)' }}>Digital Receipt</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-200" style={{ fontFamily: 'var(--font-caption)' }}>Paid on</p>
            <p className="text-xs font-medium text-white" style={{ fontFamily: 'var(--font-data)' }}>
              {new Date(receipt.paidAt)?.toLocaleDateString('en-GB')}
            </p>
          </div>
        </div>

        {/* Amount */}
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <span className="text-sm font-medium" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            Total Amount Paid
          </span>
          <span
            className="text-2xl font-bold"
            style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-data)' }}
          >
            {receipt?.total} DH
          </span>
        </div>

        {/* Details */}
        <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
          {rows?.map(({ label, value, icon }, idx) => (
            <div
              key={label}
              className="flex items-center justify-between px-5 py-3"
              style={{ backgroundColor: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}
            >
              <div className="flex items-center gap-2">
                <Icon name={icon} size={13} color="var(--color-muted-foreground)" strokeWidth={2} />
                <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                  {label}
                </span>
              </div>
              <span className="text-xs font-medium text-right max-w-[55%] truncate" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-data)' }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3 flex items-center gap-2"
          style={{
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'rgba(30,58,138,0.1)',
          }}
        >
          <Icon name="ShieldCheck" size={13} color="var(--color-secondary)" strokeWidth={2} />
          <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            256-bit SSL encrypted · PCI DSS compliant · Verified transaction
          </span>
        </div>
      </div>
      {/* Actions */}
      <div className="flex gap-3 mt-5">
        <Button
          variant="outline"
          className="flex-1"
          iconName="Printer"
          iconPosition="left"
          iconSize={15}
          onClick={onPrint}
        >
          Print
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          iconName="Download"
          iconPosition="left"
          iconSize={15}
          onClick={onPrint}
        >
          Save PDF
        </Button>
        <Button
          variant="default"
          className="flex-1"
          iconName="CheckCircle"
          iconPosition="left"
          iconSize={15}
          onClick={onClose}
        >
          Done
        </Button>
      </div>
    </div>
  );
};

export default ReceiptCard;