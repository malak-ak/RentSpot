import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from 'components/AppIcon';

const NAV_ITEMS = [
  { label: 'Home', path: '/homepage', icon: 'Home' },
  { label: 'Basketball', path: '/basketball-reservation', icon: 'Circle' },
  { label: 'Volleyball', path: '/volleyball-reservation', icon: 'Volleyball' },
  { label: 'Padel', path: '/padel-reservation', icon: 'Zap' },
  { label: 'Football', path: '/football-reservation', icon: 'Trophy' },
];

const SportNavigationHeader = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const isActive = (path) => location?.pathname === path;

  useEffect(() => {
    setMobileOpen(false);
  }, [location?.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.key === 'Escape') setMobileOpen(false);
    };
    const handleClickOutside = (e) => {
      if (
        menuRef?.current &&
        !menuRef?.current?.contains(e?.target) &&
        toggleRef?.current &&
        !toggleRef?.current?.contains(e?.target)
      ) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <header className="nav-header" role="banner">
        {/* Logo */}
        <Link to="/homepage" className="nav-logo-container" aria-label="SportVenue - Go to homepage">
          <div className="nav-logo">
            <Icon name="Zap" size={20} color="#FFFFFF" strokeWidth={2.5} />
          </div>
          <span
            className="font-heading font-700 text-foreground text-lg hidden sm:block"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '-0.01em' }}
          >
            Sport<span style={{ color: 'var(--color-accent)' }}>Venue</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-1 mx-auto"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-md font-caption font-medium text-sm
                transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
                min-h-[40px] min-w-[40px]
                ${isActive(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-glow-md'
                  : 'text-muted-foreground hover:text-foreground hover:bg-surface-3'
                }
              `}
              aria-current={isActive(item?.path) ? 'page' : undefined}
            >
              <Icon name={item?.icon} size={16} color="currentColor" strokeWidth={2} />
              {item?.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden lg:flex items-center gap-3 ml-auto">
          <Link
            to="/payment-receipt-system"
            className={`
              flex items-center gap-2 px-4 py-2 rounded-md font-caption font-medium text-sm
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              min-h-[40px]
              ${isActive('/payment-receipt-system')
                ? 'bg-accent text-accent-foreground shadow-glow-accent' :'bg-accent text-accent-foreground hover:shadow-glow-accent hover:scale-[1.02]'
              }
            `}
            aria-label="View payment and receipts"
          >
            <Icon name="CreditCard" size={16} color="currentColor" strokeWidth={2} />
            Book Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={toggleRef}
          className="lg:hidden ml-auto flex items-center justify-center w-10 h-10 rounded-md text-muted-foreground hover:text-foreground hover:bg-surface-3 transition-all duration-[250ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <Icon name={mobileOpen ? 'X' : 'Menu'} size={22} color="currentColor" strokeWidth={2} />
        </button>
      </header>
      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu-panel lg:hidden ${mobileOpen ? 'open' : ''}`}
        aria-hidden={!mobileOpen}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-md font-caption font-medium text-sm
                transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
                min-h-[48px]
                ${isActive(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-glow-md'
                  : 'text-muted-foreground hover:text-foreground hover:bg-surface-3'
                }
              `}
              aria-current={isActive(item?.path) ? 'page' : undefined}
              tabIndex={mobileOpen ? 0 : -1}
            >
              <Icon name={item?.icon} size={18} color="currentColor" strokeWidth={2} />
              {item?.label}
            </Link>
          ))}

          <div className="mt-2 pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
            <Link
              to="/payment-receipt-system"
              className="flex items-center gap-3 px-4 py-3 rounded-md font-caption font-medium text-sm bg-accent text-accent-foreground min-h-[48px] transition-all duration-[250ms]"
              tabIndex={mobileOpen ? 0 : -1}
              aria-label="Book now - payment and receipts"
            >
              <Icon name="CreditCard" size={18} color="currentColor" strokeWidth={2} />
              Book Now
            </Link>
          </div>
        </nav>
      </div>
      {/* Spacer to prevent content overlap with fixed header */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
};

export default SportNavigationHeader;