import React, { useState, useCallback } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';

const INITIAL_FORM = {
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  billingEmail: '',
};

const PaymentForm = ({ booking, onSuccess }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const formatCardNumber = (v) => v?.replace(/\D/g, '')?.slice(0, 16)?.replace(/(.{4})/g, '$1 ')?.trim();
  const formatExpiry = (v) => {
    const d = v?.replace(/\D/g, '')?.slice(0, 4);
    return d?.length >= 3 ? `${d?.slice(0, 2)}/${d?.slice(2)}` : d;
  };

  const handleChange = useCallback((field) => (e) => {
    let val = e?.target?.value;
    if (field === 'cardNumber') val = formatCardNumber(val);
    if (field === 'expiryDate') val = formatExpiry(val);
    if (field === 'cvv') val = val?.replace(/\D/g, '')?.slice(0, 4);
    setForm((p) => ({ ...p, [field]: val }));
    setErrors((p) => ({ ...p, [field]: '' }));
  }, []);

  const validate = () => {
    const e = {};
    if (!form?.cardholderName?.trim()) e.cardholderName = 'Cardholder name is required';
    if (form?.cardNumber?.replace(/\s/g, '')?.length < 16) e.cardNumber = 'Enter a valid 16-digit card number';
    if (!/^\d{2}\/\d{2}$/?.test(form?.expiryDate)) e.expiryDate = 'Enter expiry in MM/YY format';
    if (form?.cvv?.length < 3) e.cvv = 'Enter a valid CVV (3-4 digits)';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(form?.billingEmail)) e.billingEmail = 'Enter a valid email address';
    setErrors(e);
    return Object.keys(e)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validate()) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2200));
    const receipt = {
      ...booking,
      transactionId: `TXN-${Date.now()}`,
      paidAt: new Date()?.toISOString(),
      last4: form?.cardNumber?.replace(/\s/g, '')?.slice(-4),
      email: form?.billingEmail,
    };
    setProcessing(false);
    onSuccess(receipt);
  };

  if (processing) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-5">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            border: '2px solid var(--color-secondary)',
            backgroundColor: 'rgba(59,130,246,0.1)',
            animation: 'spin 1s linear infinite',
          }}
        >
          <Icon name="Loader2" size={28} color="var(--color-secondary)" strokeWidth={2} />
        </div>
        <div className="text-center">
          <p className="font-semibold text-base mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}>
            Processing Payment
          </p>
          <p className="text-sm" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            Please do not close this window...
          </p>
        </div>
        <div className="w-full flex flex-col gap-2 mt-2">
          {[80, 60, 70]?.map((w, i) => (
            <div key={i} className="skeleton h-3 rounded" style={{ width: `${w}%`, animationDelay: `${i * 150}ms` }} />
          ))}
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Booking Summary */}
      <div
        className="p-4 rounded-xl"
        style={{ backgroundColor: 'var(--color-surface-1)', border: '1px solid var(--color-border)' }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
          Booking Summary
        </p>
        <div className="flex flex-col gap-1.5">
          {[
            { label: 'Sport', value: booking?.sport },
            { label: 'Venue', value: booking?.venue },
            { label: 'Date', value: booking?.date },
            { label: 'Time', value: booking?.time },
            { label: 'Reserver', value: booking?.reserverName },
          ]?.map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>{label}</span>
              <span className="text-sm font-medium" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>{value}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-2 mt-1" style={{ borderTop: '1px solid var(--color-border)' }}>
            <span className="text-sm font-semibold" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>Total</span>
            <span className="text-lg font-bold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-data)' }}>
              {booking?.total} DH
            </span>
          </div>
        </div>
      </div>
      {/* Card Fields */}
      <Input
        label="Cardholder Name"
        type="text"
        placeholder="John Smith"
        value={form?.cardholderName}
        onChange={handleChange('cardholderName')}
        error={errors?.cardholderName}
        required
        autoComplete="cc-name"
      />
      <Input
        label="Card Number"
        type="text"
        placeholder="1234 5678 9012 3456"
        value={form?.cardNumber}
        onChange={handleChange('cardNumber')}
        error={errors?.cardNumber}
        required
        autoComplete="cc-number"
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Expiry Date"
          type="text"
          placeholder="MM/YY"
          value={form?.expiryDate}
          onChange={handleChange('expiryDate')}
          error={errors?.expiryDate}
          required
          autoComplete="cc-exp"
        />
        <Input
          label="CVV"
          type="text"
          placeholder="123"
          value={form?.cvv}
          onChange={handleChange('cvv')}
          error={errors?.cvv}
          required
          autoComplete="cc-csc"
        />
      </div>
      <Input
        label="Billing Email"
        type="email"
        placeholder="you@example.com"
        value={form?.billingEmail}
        onChange={handleChange('billingEmail')}
        error={errors?.billingEmail}
        required
        autoComplete="email"
      />
      {/* Security note */}
      <div
        className="flex items-center gap-2 p-3 rounded-lg"
        style={{ backgroundColor: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
      >
        <Icon name="Shield" size={15} color="var(--color-success)" strokeWidth={2} />
        <span className="text-xs" style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}>
          256-bit SSL encrypted · PCI DSS compliant · Secure payment
        </span>
      </div>
      <Button
        variant="default"
        fullWidth
        type="submit"
        iconName="Lock"
        iconPosition="left"
        iconSize={16}
      >
        Pay {booking?.total} DH Securely
      </Button>
    </form>
  );
};

export default PaymentForm;