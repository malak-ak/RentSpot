import React from 'react';
import Input from 'components/ui/Input';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const HOUR_OPTIONS = [1, 2, 3, 4, 5, 6];

const ReservationForm = ({ formData, errors, onChange, onHoursChange, onSubmit, loading }) => {
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 md:gap-5">
      {/* Name */}
      <Input
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
        value={formData?.name}
        onChange={(e) => onChange('name', e?.target?.value)}
        error={errors?.name}
        required
      />
      {/* Email */}
      <Input
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        value={formData?.email}
        onChange={(e) => onChange('email', e?.target?.value)}
        error={errors?.email}
        required
      />
      {/* Phone */}
      <Input
        label="Phone Number"
        type="tel"
        placeholder="+212 6XX XXX XXX"
        value={formData?.phone}
        onChange={(e) => onChange('phone', e?.target?.value)}
        error={errors?.phone}
        required
      />
      {/* Date */}
      <Input
        label="Reservation Date"
        type="date"
        value={formData?.date}
        onChange={(e) => onChange('date', e?.target?.value)}
        error={errors?.date}
        required
        min={new Date()?.toISOString()?.split('T')?.[0]}
      />
      {/* Time Slot */}
      <div className="flex flex-col gap-1">
        <label
          className="font-caption text-sm font-medium"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}
        >
          Preferred Time Slot <span style={{ color: 'var(--color-destructive)' }}>*</span>
        </label>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
          {['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00']?.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => onChange('timeSlot', slot)}
              className="py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: formData?.timeSlot === slot ? 'var(--color-secondary)' : 'var(--color-surface-2)',
                color: formData?.timeSlot === slot ? '#fff' : 'var(--color-muted-foreground)',
                border: formData?.timeSlot === slot ? '1px solid var(--color-secondary)' : '1px solid var(--color-border)',
                fontFamily: 'var(--font-caption)',
                minHeight: '44px',
              }}
            >
              {slot}
            </button>
          ))}
        </div>
        {errors?.timeSlot && (
          <p className="text-xs mt-1" style={{ color: 'var(--color-destructive)', fontFamily: 'var(--font-caption)' }}>
            {errors?.timeSlot}
          </p>
        )}
      </div>
      {/* Hours */}
      <div className="flex flex-col gap-1">
        <label
          className="font-caption text-sm font-medium"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}
        >
          Number of Hours <span style={{ color: 'var(--color-destructive)' }}>*</span>
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onHoursChange(Math.max(1, (formData?.hours || 1) - 1))}
            className="w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-foreground)',
              flexShrink: 0,
            }}
            aria-label="Decrease hours"
          >
            <Icon name="Minus" size={18} color="currentColor" strokeWidth={2} />
          </button>
          <div
            className="flex-1 text-center py-2 rounded-lg font-data font-bold text-xl"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-data)',
            }}
          >
            {formData?.hours || 1}
          </div>
          <button
            type="button"
            onClick={() => onHoursChange(Math.min(6, (formData?.hours || 1) + 1))}
            className="w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-foreground)',
              flexShrink: 0,
            }}
            aria-label="Increase hours"
          >
            <Icon name="Plus" size={18} color="currentColor" strokeWidth={2} />
          </button>
        </div>
        <p className="text-xs mt-1" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
          Maximum 6 hours per booking
        </p>
        {errors?.hours && (
          <p className="text-xs" style={{ color: 'var(--color-destructive)', fontFamily: 'var(--font-caption)' }}>
            {errors?.hours}
          </p>
        )}
      </div>
      {/* Notes */}
      <div className="flex flex-col gap-1">
        <label
          className="font-caption text-sm font-medium"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}
        >
          Additional Notes
        </label>
        <textarea
          placeholder="Any special requirements or notes..."
          value={formData?.notes}
          onChange={(e) => onChange('notes', e?.target?.value)}
          rows={3}
          className="w-full rounded-lg px-4 py-3 text-sm resize-none focus:outline-none transition-all duration-200"
          style={{
            backgroundColor: 'var(--color-input)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-foreground)',
            fontFamily: 'var(--font-caption)',
          }}
        />
      </div>
      <Button
        variant="default"
        fullWidth
        type="submit"
        loading={loading}
        iconName="CreditCard"
        iconPosition="left"
        iconSize={18}
        className="mt-2"
      >
        Proceed to Payment
      </Button>
    </form>
  );
};

export default ReservationForm;