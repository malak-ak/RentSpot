import React, { useState, useEffect, useRef, useCallback } from 'react';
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

const INITIAL_ERRORS = {
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  billingEmail: '',
};

const PaymentModal = ({
  isOpen = false,
  onClose,
  onSuccess,
  bookingDetails = null,
}) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [step, setStep] = useState('payment'); // 'payment' | 'processing' | 'receipt'
  const [receiptData, setReceiptData] = useState(null);
  const modalRef = useRef(null);
  const firstFocusRef = useRef(null);

  const booking = bookingDetails || {
    sport: 'Basketball',
    venue: 'Court A - Indoor',
    date: '2026-03-05',
    time: '18:00 - 20:00',
    duration: 2,
    pricePerHour: 45,
    total: 90,
    bookingId: 'BK-2026-0305-001',
  };

  useEffect(() => {
    if (isOpen) {
      setStep('payment');
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);
      setTimeout(() => firstFocusRef?.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.key === 'Escape' && isOpen && step !== 'processing') {
        onClose?.();
      }
      // Trap focus within modal
      if (e?.key === 'Tab' && modalRef?.current) {
        const focusable = modalRef?.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabIndex="-1"])'
        );
        const first = focusable?.[0];
        const last = focusable?.[focusable?.length - 1];
        if (e?.shiftKey && document.activeElement === first) {
          e?.preventDefault();
          last?.focus();
        } else if (!e?.shiftKey && document.activeElement === last) {
          e?.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, step, onClose]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const formatCardNumber = (value) => {
    const digits = value?.replace(/\D/g, '')?.slice(0, 16);
    return digits?.replace(/(.{4})/g, '$1 ')?.trim();
  };

  const formatExpiry = (value) => {
    const digits = value?.replace(/\D/g, '')?.slice(0, 4);
    if (digits?.length >= 3) return `${digits?.slice(0, 2)}/${digits?.slice(2)}`;
    return digits;
  };

  const handleChange = useCallback((field) => (e) => {
    let val = e?.target?.value;
    if (field === 'cardNumber') val = formatCardNumber(val);
    if (field === 'expiryDate') val = formatExpiry(val);
    if (field === 'cvv') val = val?.replace(/\D/g, '')?.slice(0, 4);
    setForm((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  const validate = () => {
    const newErrors = { ...INITIAL_ERRORS };
    let valid = true;

    if (!form?.cardholderName?.trim()) {
      newErrors.cardholderName = 'Cardholder name is required';
      valid = false;
    }
    const rawCard = form?.cardNumber?.replace(/\s/g, '');
    if (rawCard?.length < 16) {
      newErrors.cardNumber = 'Enter a valid 16-digit card number';
      valid = false;
    }
    if (!/^\d{2}\/\d{2}$/?.test(form?.expiryDate)) {
      newErrors.expiryDate = 'Enter expiry in MM/YY format';
      valid = false;
    }
    if (form?.cvv?.length < 3) {
      newErrors.cvv = 'Enter a valid CVV (3-4 digits)';
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(form?.billingEmail)) {
      newErrors.billingEmail = 'Enter a valid email address';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validate()) return;

    setStep('processing');

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2200));

    const receipt = {
      ...booking,
      transactionId: `TXN-${Date.now()}`,
      paidAt: new Date()?.toISOString(),
      last4: form?.cardNumber?.replace(/\s/g, '')?.slice(-4),
      email: form?.billingEmail,
    };
    setReceiptData(receipt);
    setStep('receipt');
    onSuccess?.(receipt);
  };

  const handleOverlayClick = (e) => {
    if (e?.target === e?.currentTarget && step !== 'processing') {
      onClose?.();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="payment-modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="payment-modal-content" ref={modalRef}>

        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-md flex items-center justify-center"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Icon
                name={step === 'receipt' ? 'CheckCircle' : 'CreditCard'}
                size={18}
                color="#FFFFFF"
                strokeWidth={2}
              />
            </div>
            <h2
              id="payment-modal-title"
              className="font-heading font-semibold text-foreground text-lg"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {step === 'payment' && 'Secure Payment'}
              {step === 'processing' && 'Processing...'}
              {step === 'receipt' && 'Booking Confirmed!'}
            </h2>
          </div>
          {step !== 'processing' && (
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-surface-3 transition-all duration-[250ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Close payment modal"
            >
              <Icon name="X" size={18} color="currentColor" strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Booking Summary */}
        {(step === 'payment' || step === 'processing') && (
          <div
            className="mx-6 mt-4 p-4 rounded-md"
            style={{
              backgroundColor: 'var(--color-surface-1)',
              border: '1px solid var(--color-border)',
            }}
          >
            <p
              className="font-caption text-xs font-medium uppercase tracking-wider mb-3"
              style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
            >
              Booking Summary
            </p>
            <div className="flex flex-col gap-1.5">
              {[
                { label: 'Sport', value: booking?.sport },
                { label: 'Venue', value: booking?.venue },
                { label: 'Date', value: booking?.date },
                { label: 'Time', value: booking?.time },
              ]?.map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span
                    className="font-caption text-sm"
                    style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
                  >
                    {label}
                  </span>
                  <span
                    className="font-caption text-sm font-medium text-foreground"
                    style={{ fontFamily: 'var(--font-caption)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
              <div
                className="flex justify-between items-center pt-2 mt-1"
                style={{ borderTop: '1px solid var(--color-border)' }}
              >
                <span
                  className="font-caption text-sm font-semibold text-foreground"
                  style={{ fontFamily: 'var(--font-caption)' }}
                >
                  Total
                </span>
                <span
                  className="font-data font-medium text-base"
                  style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-data)' }}
                >
                  ${booking?.total?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Payment Form */}
        {step === 'payment' && (
          <form onSubmit={handleSubmit} noValidate className="px-6 pb-6 pt-4">
            <div className="flex flex-col gap-4">
              <Input
                ref={firstFocusRef}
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
                inputMode="numeric"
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
                  inputMode="numeric"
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
                  inputMode="numeric"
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
            </div>

            {/* Security badge */}
            <div
              className="flex items-center gap-2 mt-4 p-3 rounded-md"
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
              }}
            >
              <Icon name="Shield" size={16} color="var(--color-success)" strokeWidth={2} />
              <span
                className="font-caption text-xs"
                style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}
              >
                256-bit SSL encrypted · PCI DSS compliant · Secure payment processing
              </span>
            </div>

            <Button
              variant="default"
              fullWidth
              className="mt-5"
              type="submit"
              iconName="Lock"
              iconPosition="left"
              iconSize={16}
            >
              Pay ${booking?.total?.toFixed(2)} Securely
            </Button>
          </form>
        )}

        {/* Processing State */}
        {step === 'processing' && (
          <div className="flex flex-col items-center justify-center px-6 py-12 gap-5">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                border: '2px solid var(--color-secondary)',
                animation: 'spin 1s linear infinite',
              }}
            >
              <Icon name="Loader2" size={28} color="var(--color-secondary)" strokeWidth={2} />
            </div>
            <div className="text-center">
              <p
                className="font-heading font-semibold text-foreground text-base mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Processing Payment
              </p>
              <p
                className="font-caption text-sm"
                style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
              >
                Please do not close this window...
              </p>
            </div>
            {/* Skeleton rows */}
            <div className="w-full flex flex-col gap-2 mt-2">
              {[80, 60, 70]?.map((w, i) => (
                <div
                  key={i}
                  className="skeleton h-3 rounded"
                  style={{ width: `${w}%`, animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Receipt */}
        {step === 'receipt' && receiptData && (
          <div className="px-6 pb-6 pt-4">
            {/* Success banner */}
            <div
              className="flex items-center gap-3 p-4 rounded-md mb-5"
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <Icon name="CheckCircle" size={22} color="var(--color-success)" strokeWidth={2} />
              <div>
                <p
                  className="font-caption font-semibold text-sm"
                  style={{ color: 'var(--color-success)', fontFamily: 'var(--font-caption)' }}
                >
                  Payment Successful
                </p>
                <p
                  className="font-caption text-xs mt-0.5"
                  style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
                >
                  Confirmation sent to {receiptData?.email}
                </p>
              </div>
            </div>

            {/* Receipt table */}
            <div
              className="rounded-md overflow-hidden"
              style={{ border: '1px solid var(--color-border)' }}
            >
              {[
                { label: 'Booking ID', value: receiptData?.bookingId },
                { label: 'Transaction ID', value: receiptData?.transactionId },
                { label: 'Sport', value: receiptData?.sport },
                { label: 'Venue', value: receiptData?.venue },
                { label: 'Date', value: receiptData?.date },
                { label: 'Time', value: receiptData?.time },
                { label: 'Card', value: `•••• •••• •••• ${receiptData?.last4}` },
              ]?.map(({ label, value }, idx) => (
                <div
                  key={label}
                  className="flex justify-between items-center px-4 py-3"
                  style={{
                    backgroundColor: idx % 2 === 0 ? 'var(--color-surface-1)' : 'var(--color-surface-2)',
                    borderBottom: idx < 6 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <span
                    className="font-caption text-sm"
                    style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
                  >
                    {label}
                  </span>
                  <span
                    className="font-data text-sm text-foreground"
                    style={{ fontFamily: 'var(--font-data)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
              <div
                className="flex justify-between items-center px-4 py-3"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <span
                  className="font-caption font-semibold text-sm text-white"
                  style={{ fontFamily: 'var(--font-caption)' }}
                >
                  Amount Paid
                </span>
                <span
                  className="font-data font-medium text-base"
                  style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-data)' }}
                >
                  ${receiptData?.total?.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <Button
                variant="outline"
                className="flex-1"
                iconName="Download"
                iconPosition="left"
                iconSize={16}
                onClick={() => window.print()}
              >
                Download
              </Button>
              <Button
                variant="default"
                className="flex-1"
                iconName="CheckCircle"
                iconPosition="left"
                iconSize={16}
                onClick={onClose}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default PaymentModal;