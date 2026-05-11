import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Icon from 'components/AppIcon';

import SportNavigationHeader from 'components/ui/SportNavigationHeader';

import PaymentForm from './components/PaymentForm';
import ReceiptCard from './components/ReceiptCard';
import SecurityBadge from './components/SecurityBadge';
import RecentBookings from './components/RecentBookings';

/* ── Animated background circles ── */
const BG_CIRCLES = [
  { w: 420, h: 420, top: '-10%', left: '-8%', delay: '0s', dur: '14s' },
  { w: 300, h: 300, top: '55%', right: '-6%', delay: '3s', dur: '18s' },
  { w: 200, h: 200, top: '30%', left: '45%', delay: '6s', dur: '12s' },
  { w: 150, h: 150, bottom: '5%', left: '20%', delay: '1.5s', dur: '16s' },
];

const DEFAULT_BOOKING = {
  bookingId: 'BK-2026-0304-001',
  sport: 'Basketball',
  venue: 'Court A - Indoor',
  date: '04/03/2026',
  time: '18:00 - 20:00',
  duration: 2,
  pricePerHour: 90,
  total: 180,
  reserverName: 'Guest User',
  contact: '+212 600 000 000',
};

const PaymentReceiptSystem = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(DEFAULT_BOOKING);
  const [receipt, setReceipt] = useState(null);
  const [step, setStep] = useState('payment'); // 'payment' | 'receipt'

  useEffect(() => {
    if (location?.state?.booking) {
      setBooking(location?.state?.booking);
    }
  }, [location?.state]);

  const handleSuccess = (receiptData) => {
    setReceipt(receiptData);
    setStep('receipt');
  };

  const handleDone = () => {
    navigate('/homepage');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSelectBooking = (b) => {
    setBooking({
      bookingId: b?.id,
      sport: b?.sport,
      venue: b?.venue,
      date: b?.date,
      time: b?.time,
      duration: 2,
      pricePerHour: b?.total / 2,
      total: b?.total,
      reserverName: 'Guest User',
      contact: '+212 600 000 000',
    });
    setStep('payment');
    setReceipt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Animated background circles */}
      {BG_CIRCLES?.map((c, i) => (
        <div
          key={i}
          className="bg-animated-circle"
          style={{
            width: c?.w,
            height: c?.h,
            top: c?.top,
            left: c?.left,
            right: c?.right,
            bottom: c?.bottom,
            background: 'radial-gradient(circle, rgba(30,58,138,0.6) 0%, rgba(59,130,246,0.2) 60%, transparent 100%)',
            animationDelay: c?.delay,
            animationDuration: c?.dur,
          }}
        />
      ))}
      <SportNavigationHeader />
      <main className="relative z-10 px-4 md:px-6 lg:px-8 py-8 md:py-10 lg:py-12 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 md:mb-10">
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1.5 text-sm transition-colors hover:text-foreground"
              style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}
            >
              <Icon name="ChevronLeft" size={16} color="currentColor" strokeWidth={2} />
              Back
            </button>
          </div>
          <h1
            className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}
          >
            {step === 'receipt' ? 'Booking Confirmed' : 'Secure Payment'}
          </h1>
          <p className="text-sm md:text-base" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            {step === 'receipt' ?'Your venue has been reserved. Save your digital receipt below.' :'Complete your reservation with our secure payment system.'}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left: Payment / Receipt */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl p-5 md:p-6 lg:p-8"
              style={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {/* Step indicator */}
              <div className="flex items-center gap-3 mb-6">
                {['payment', 'receipt']?.map((s, idx) => (
                  <React.Fragment key={s}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor: step === s || (s === 'receipt' && step === 'receipt')
                            ? (s === 'receipt' && step === 'receipt' ? 'var(--color-success)' : 'var(--color-primary)')
                            : 'var(--color-surface-3)',
                          color: '#fff',
                          fontFamily: 'var(--font-data)',
                        }}
                      >
                        {s === 'receipt' && step === 'receipt' ? (
                          <Icon name="Check" size={13} color="#fff" strokeWidth={3} />
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <span
                        className="text-xs font-medium capitalize hidden sm:block"
                        style={{
                          color: step === s ? 'var(--color-foreground)' : 'var(--color-muted-foreground)',
                          fontFamily: 'var(--font-caption)',
                        }}
                      >
                        {s === 'payment' ? 'Payment Details' : 'Confirmation'}
                      </span>
                    </div>
                    {idx === 0 && (
                      <div
                        className="flex-1 h-px"
                        style={{ backgroundColor: step === 'receipt' ? 'var(--color-success)' : 'var(--color-border)' }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {step === 'payment' && (
                <PaymentForm booking={booking} onSuccess={handleSuccess} />
              )}

              {step === 'receipt' && (
                <ReceiptCard receipt={receipt} onClose={handleDone} onPrint={handlePrint} />
              )}
            </div>
          </div>

          {/* Right: Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Security Badge */}
            <SecurityBadge />

            {/* Quick Links */}
            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                Quick Navigation
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Homepage', path: '/homepage', icon: 'Home' },
                  { label: 'Basketball', path: '/basketball-reservation', icon: 'Circle' },
                ]?.map(({ label, path, icon }) => (
                  <button
                    key={path}
                    onClick={() => navigate(path)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all duration-200 hover:scale-[1.01]"
                    style={{
                      backgroundColor: 'var(--color-surface-1)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-foreground)',
                    }}
                  >
                    <Icon name={icon} size={15} color="var(--color-secondary)" strokeWidth={2} />
                    <span className="text-sm" style={{ fontFamily: 'var(--font-caption)' }}>{label}</span>
                    <Icon name="ChevronRight" size={13} color="var(--color-muted-foreground)" strokeWidth={2} className="ml-auto" />
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Bookings */}
            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            >
              <RecentBookings onSelectBooking={handleSelectBooking} />
            </div>

            {/* Help */}
            <div
              className="rounded-xl p-4 flex items-start gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(245,158,11,0.05))',
                border: '1px solid rgba(245,158,11,0.2)',
              }}
            >
              <Icon name="HelpCircle" size={18} color="var(--color-accent)" strokeWidth={2} />
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-heading)' }}>
                  Need Help?
                </p>
                <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                  Contact our support team at{' '}
                  <span style={{ color: 'var(--color-accent)' }}>support@sportvenue.ma</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 text-center" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            &copy; {new Date()?.getFullYear()} SportVenue. All rights reserved. · Secured by 256-bit SSL
          </p>
        </footer>
      </main>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
        }
      `}</style>
    </div>
  );
};

export default PaymentReceiptSystem;