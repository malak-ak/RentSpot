import React from 'react';
import Icon from 'components/AppIcon';


const RECENT = [
  {
    id: 'BK-2026-0304-003',
    sport: 'Basketball',
    venue: 'Court A - Indoor',
    date: '04/03/2026',
    time: '16:00 - 18:00',
    total: 180,
    status: 'confirmed',
    icon: 'Circle',
  },
  {
    id: 'BK-2026-0303-007',
    sport: 'Padel',
    venue: 'Padel Court 2',
    date: '03/03/2026',
    time: '10:00 - 11:00',
    total: 120,
    status: 'confirmed',
    icon: 'Zap',
  },
  {
    id: 'BK-2026-0301-012',
    sport: 'Football',
    venue: 'Main Stadium - Pitch B',
    date: '01/03/2026',
    time: '19:00 - 21:00',
    total: 300,
    status: 'confirmed',
    icon: 'Trophy',
  },
];

const statusColor = {
  confirmed: { bg: 'rgba(16,185,129,0.1)', text: 'var(--color-success)', border: 'rgba(16,185,129,0.25)' },
  pending: { bg: 'rgba(245,158,11,0.1)', text: 'var(--color-warning)', border: 'rgba(245,158,11,0.25)' },
};

const RecentBookings = ({ onSelectBooking }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold text-base" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}>
        Recent Bookings
      </h3>
      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(59,130,246,0.1)', color: 'var(--color-secondary)', fontFamily: 'var(--font-caption)' }}>
        {RECENT?.length} records
      </span>
    </div>
    <div className="flex flex-col gap-3">
      {RECENT?.map((b) => {
        const sc = statusColor?.[b?.status] || statusColor?.confirmed;
        return (
          <div
            key={b?.id}
            className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer hover:scale-[1.01]"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
            }}
            onClick={() => onSelectBooking && onSelectBooking(b)}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'rgba(30,58,138,0.4)' }}
            >
              <Icon name={b?.icon} size={18} color="var(--color-secondary)" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-semibold truncate" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-heading)' }}>
                  {b?.sport}
                </p>
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: sc?.bg, color: sc?.text, border: `1px solid ${sc?.border}`, fontFamily: 'var(--font-caption)' }}
                >
                  {b?.status}
                </span>
              </div>
              <p className="text-xs truncate mt-0.5" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                {b?.venue} · {b?.date}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-bold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-data)' }}>
                {b?.total} DH
              </p>
              <p className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
                {b?.time}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default RecentBookings;