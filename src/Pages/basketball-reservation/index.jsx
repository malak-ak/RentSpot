import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import SportNavigationHeader from 'components/ui/SportNavigationHeader';
import PaymentModal from 'components/ui/PaymentModal';
import AnimatedBackground from './components/AnimatedBackground';
import ReservationForm from './components/ReservationForm';
import PricingDisplay from './components/PricingDisplay';
import SecurityBadge from './components/SecurityBadge';
import Icon from 'components/AppIcon';
import SportHero from './components/SportHero';

const HOURLY_RATE = 0;

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  date: '',
  timeSlot: '',
  hours: 1,
  notes: '',
};

const BasketballReservation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const total = (formData?.hours || 1) * HOURLY_RATE;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleHoursChange = (val) => {
    setFormData((prev) => ({ ...prev, hours: val }));
    setErrors((prev) => ({ ...prev, hours: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) newErrors.name = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) newErrors.email = 'Enter a valid email address';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.date) newErrors.date = 'Please select a reservation date';
    if (!formData?.timeSlot) newErrors.timeSlot = 'Please select a time slot';
    if (!formData?.hours || formData?.hours < 1) newErrors.hours = 'Select at least 1 hour';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors)?.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setPaymentOpen(true);
    }, 400);
  };

  const handlePaymentSuccess = (receipt) => {
    navigate('/payment-receipt-system', { state: { receipt } });
  };

  const bookingDetails = {
    sport: 'Basketball',
    venue: 'Basketball Court A - Indoor',
    date: formData?.date || new Date()?.toISOString()?.split('T')?.[0],
    time: formData?.timeSlot
      ? `${formData?.timeSlot} - ${String(parseInt(formData?.timeSlot) + formData?.hours)?.padStart(2, '0')}:00`
      : '18:00 - 20:00',
    duration: formData?.hours || 1,
    pricePerHour: HOURLY_RATE,
    total,
    bookingId: `BK-BBALL-${Date.now()?.toString()?.slice(-6)}`,
  };

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--color-background)' }}>
      <AnimatedBackground />
      <div className="relative" style={{ zIndex: 1 }}>
        <SportNavigationHeader />

        <main className="px-4 md:px-6 lg:px-8 py-6 md:py-10 max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-6 md:mb-8" aria-label="Breadcrumb">
            <button
              onClick={() => navigate('/homepage')}
              className="flex items-center gap-1 text-sm transition-colors duration-200 hover:text-white"
              style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <Icon name="Home" size={14} color="currentColor" strokeWidth={2} />
              Home
            </button>
            <Icon name="ChevronRight" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
            <span className="text-sm font-medium" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-caption)' }}>
              Basketball Reservation
            </span>
          </nav>

          {/* Sport Hero Section */}
          <SportHero
            imageUrl="https://images.unsplash.com/photo-1546519638405-a9f9e8b8b9f2?w=900&q=80"
            imageAlt="Basketball player dunking the ball in a professional indoor court with dramatic arena lighting"
            quote="Dominate the court — your game starts here."
            accentColor="rgba(59,130,246,0.9)"
          />

          {/* Page Header */}
          <div className="flex items-center gap-4 mb-6 md:mb-10">
            <div
              className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
                boxShadow: '0 8px 24px rgba(59,130,246,0.3)',
              }}
            >
              <Icon name="Circle" size={28} color="#FFFFFF" strokeWidth={2} />
            </div>
            <div>
              <h1
                className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Basketball Court
              </h1>
              <p className="text-sm md:text-base mt-1" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                Reserve your court — Indoor &amp; Outdoor available
              </p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
            {/* Form Column */}
            <div className="lg:col-span-3">
              <div
                className="rounded-2xl p-5 md:p-8"
                style={{
                  backgroundColor: 'rgba(30,41,59,0.85)',
                  border: '1px solid var(--color-border)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <h2
                  className="font-heading font-semibold text-lg md:text-xl text-white mb-5 md:mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Reservation Details
                </h2>
                <ReservationForm
                  formData={formData}
                  errors={errors}
                  onChange={handleChange}
                  onHoursChange={handleHoursChange}
                  onSubmit={handleSubmit}
                  loading={submitting}
                />
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* Pricing */}
              <PricingDisplay
                hours={formData?.hours || 1}
                hourlyRate={HOURLY_RATE}
                total={total}
              />

              {/* Court Info */}
              <div
                className="rounded-xl p-4 md:p-5"
                style={{
                  backgroundColor: 'rgba(30,41,59,0.85)',
                  border: '1px solid var(--color-border)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <h3
                  className="font-heading font-semibold text-base text-white mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Court Information
                </h3>
                <div className="flex flex-col gap-3">
                  {[
                    { icon: 'MapPin', label: 'Location', value: 'SportVenue Complex, Casablanca' },
                    { icon: 'Users', label: 'Capacity', value: '10 players max' },
                    { icon: 'Clock', label: 'Operating Hours', value: '08:00 – 23:00' },
                    { icon: 'Wifi', label: 'Amenities', value: 'Locker rooms, Showers, Parking' },
                  ]?.map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: 'rgba(59,130,246,0.15)' }}
                      >
                        <Icon name={icon} size={15} color="var(--color-secondary)" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                          {label}
                        </p>
                        <p className="text-sm font-medium text-white" style={{ fontFamily: 'var(--font-caption)' }}>
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Badge */}
              <SecurityBadge />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer
          className="mt-12 py-6 px-4 md:px-6 lg:px-8 text-center"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
            &copy; {new Date()?.getFullYear()} SportVenue. All rights reserved. Your data is protected with industry-standard encryption.
          </p>
        </footer>
      </div>
      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
        bookingDetails={bookingDetails}
      />
    </div>
  );
};

export default BasketballReservation;