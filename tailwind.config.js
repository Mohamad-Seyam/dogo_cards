/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./**/*.{js,jsx}", "*.{js,ts,jsx,tsx,mdx}"],
    theme: {
      extend: {
        colors: {
          border: "hsl(var(--border))",
          input: "hsl(var(--input))",
          ring: "hsl(var(--ring))",
          background: "hsl(var(--background))",
          foreground: "hsl(var(--foreground))",
          primary: {
            DEFAULT: "hsl(var(--primary))",
            foreground: "hsl(var(--primary-foreground))",
          },
          secondary: {
            DEFAULT: "hsl(var(--secondary))",
            foreground: "hsl(var(--secondary-foreground))",
          },
          destructive: {
            DEFAULT: "hsl(var(--destructive))",
            foreground: "hsl(var(--destructive-foreground))",
          },
          muted: {
            DEFAULT: "hsl(var(--muted))",
            foreground: "hsl(var(--muted-foreground))",
          },
          accent: {
            DEFAULT: "hsl(var(--accent))",
            foreground: "hsl(var(--accent-foreground))",
          },
          popover: {
            DEFAULT: "hsl(var(--popover))",
            foreground: "hsl(var(--popover-foreground))",
          },
          card: {
            DEFAULT: "hsl(var(--card))",
            foreground: "hsl(var(--card-foreground))",
          },
          // Theme-aware color system using CSS variables
          'theme': {
            'bg': {
              'primary': 'var(--theme-bg-primary)',
              'secondary': 'var(--theme-bg-secondary)',
              'surface': 'var(--theme-bg-surface)',
              'overlay': 'var(--theme-bg-overlay)',
            },
            'text': {
              'primary': 'var(--theme-text-primary)',
              'secondary': 'var(--theme-text-secondary)',
              'muted': 'var(--theme-text-muted)',
            },
            'border': {
              DEFAULT: 'var(--theme-border)',
              'light': 'var(--theme-border-light)',
            },
            'hover': 'var(--theme-hover)',
            'accent': 'var(--theme-accent)',
          }
        },
        borderRadius: {
          lg: "var(--radius)",
          md: "calc(var(--radius) - 2px)",
          sm: "calc(var(--radius) - 4px)",
        },
        animation: {
          "gradient-x": "gradient-x 15s ease infinite",
          "gradient-y": "gradient-y 15s ease infinite",
          "gradient-xy": "gradient-xy 15s ease infinite",
          "theme-transition": "theme-transition 0.3s ease-in-out",
        },
        keyframes: {
          "gradient-x": {
            "0%, 100%": {
              "background-size": "200% 200%",
              "background-position": "left center",
            },
            "50%": {
              "background-size": "200% 200%",
              "background-position": "right center",
            },
          },
          "theme-transition": {
            "0%": {
              opacity: "0.8",
            },
            "100%": {
              opacity: "1",
            },
          },
        },
      },
    },
    plugins: [require("tailwindcss-animate")],
  }
  