/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',       // slate-900
        foreground: 'var(--color-foreground)',       // slate-50

        card: {
          DEFAULT: 'var(--color-card)',              // slate-800
          foreground: 'var(--color-card-foreground)', // slate-100
        },

        popover: {
          DEFAULT: 'var(--color-popover)',           // slate-800
          foreground: 'var(--color-popover-foreground)', // slate-100
        },

        primary: {
          DEFAULT: 'var(--color-primary)',           // blue-900
          foreground: 'var(--color-primary-foreground)', // white
        },

        secondary: {
          DEFAULT: 'var(--color-secondary)',         // blue-500
          foreground: 'var(--color-secondary-foreground)', // white
        },

        accent: {
          DEFAULT: 'var(--color-accent)',            // amber-400
          foreground: 'var(--color-accent-foreground)', // black
        },

        muted: {
          DEFAULT: 'var(--color-muted)',             // slate-700
          foreground: 'var(--color-muted-foreground)', // slate-400
        },

        destructive: {
          DEFAULT: 'var(--color-destructive)',       // red-500
          foreground: 'var(--color-destructive-foreground)', // white
        },

        success: {
          DEFAULT: 'var(--color-success)',           // emerald-500
          foreground: 'var(--color-success-foreground)', // white
        },

        warning: {
          DEFAULT: 'var(--color-warning)',           // amber-400
          foreground: 'var(--color-warning-foreground)', // black
        },

        error: {
          DEFAULT: 'var(--color-error)',             // red-500
          foreground: 'var(--color-error-foreground)', // white
        },

        border: 'var(--color-border)',               // slate-400/20
        input: 'var(--color-input)',                 // slate-800
        ring: 'var(--color-ring)',                   // blue-500

        surface: {
          1: 'var(--color-surface-1)',               // slate-900
          2: 'var(--color-surface-2)',               // slate-800
          3: 'var(--color-surface-3)',               // slate-700
        },
      },

      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        caption: ['Inter', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
        sans: ['Source Sans 3', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'h1': ['2.75rem', { lineHeight: '1.1', fontWeight: '700' }],
        'h2': ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h3': ['1.75rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h4': ['1.375rem', { lineHeight: '1.3', fontWeight: '500' }],
        'h5': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
        'caption': ['0.875rem', { lineHeight: '1.45', letterSpacing: '0.025em' }],
      },

      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '18px',
        'xl': '24px',
        DEFAULT: '12px',
      },

      boxShadow: {
        'glow-sm': '0 2px 4px rgba(30, 58, 138, 0.1)',
        'glow-md': '0 4px 12px rgba(30, 58, 138, 0.15)',
        'glow-lg': '0 8px 24px rgba(30, 58, 138, 0.18)',
        'glow-xl': '0 20px 40px rgba(30, 58, 138, 0.2)',
        'glow-accent': '0 0 16px rgba(245, 158, 11, 0.3)',
        'glow-secondary': '0 0 16px rgba(59, 130, 246, 0.3)',
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      height: {
        'nav': '64px',
        'btn': '48px',
        'input': '48px',
        'row': '56px',
      },

      minHeight: {
        'touch': '48px',
      },

      minWidth: {
        'touch': '48px',
      },

      zIndex: {
        'nav': '200',
        'dropdown': '100',
        'modal': '300',
        'payment': '400',
        'scene': '20',
        'card': '10',
      },

      transitionTimingFunction: {
        'athletic': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      transitionDuration: {
        'base': '250ms',
      },

      animation: {
        'float': 'floatCircle 12s ease-in-out infinite',
        'skeleton': 'skeleton-pulse 1.5s ease-in-out infinite',
        'slide-down': 'slideDown 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in': 'fadeIn 250ms cubic-bezier(0.4, 0, 0.2, 1)',
      },

      keyframes: {
        floatCircle: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.06' },
          '50%': { transform: 'translateY(-30px) scale(1.05)', opacity: '0.1' },
        },
        'skeleton-pulse': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },

      maxWidth: {
        'prose': '70ch',
        'modal': '560px',
      },

      backdropBlur: {},
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
};