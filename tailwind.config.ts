import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          "50": "#f2f5f9",
          "100": "#e1e8f1",
          "200": "#c3d1e3",
          "300": "#94aecb",
          "400": "#5f84ae",
          "500": "#35608f",
          "600": "#1b4272",
          "700": "#153561",
          "800": "#0f2a4d",
          "900": "#0a1d38",
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          "50": "#f1f7f3",
          "100": "#dcebe1",
          "200": "#b9d7c4",
          "300": "#8dbb9f",
          "400": "#5e9a78",
          "500": "#3d7d5c",
          "600": "#2f6a4d",
          "700": "#265640",
          "800": "#204534",
          "900": "#193729",
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        gray: {
          "50": "#f7f8fa",
          "100": "#eef1f5",
          "200": "#e0e5ec",
          "300": "#c9d1dc",
          "400": "#97a3b4",
          "500": "#6a7788",
          "600": "#515d6d",
          "700": "#3b4655",
          "800": "#262f3c",
          "900": "#151b25"
        },
        saffron: {
          "50": "#fdf6ec",
          "100": "#faead0",
          "200": "#f2d29f",
          "300": "#ebbb6f",
          "400": "#e3a64a",
          "500": "#d38a1f",
          "600": "#b97012",
          "700": "#965a14",
          "800": "#78470f",
          "900": "#5c360b"
        },
        green: {
          "50": "#f1f7f3",
          "100": "#dcebe1",
          "200": "#b9d7c4",
          "300": "#8dbb9f",
          "400": "#5e9a78",
          "500": "#3d7d5c",
          "600": "#2f6a4d",
          "700": "#265640",
          "800": "#204534",
          "900": "#193729"
        },
        purple: {
          "50": "#f0f7f7",
          "100": "#d9ecec",
          "200": "#b5d8d8",
          "500": "#2a8c8c",
          "600": "#1d7a7a",
          "700": "#176363",
          "800": "#134f4f",
          "900": "#0e3a3a"
        },
        indigo: {
          "50": "#f1f3fa",
          "100": "#e0e5f4",
          "200": "#c3cbe8",
          "500": "#5463b0",
          "600": "#3f4f9a",
          "700": "#34417f",
          "800": "#2a3466",
          "900": "#1f2750"
        },
        orange: {
          "50": "#fdf6ec",
          "100": "#faead0",
          "200": "#f2d29f",
          "300": "#ebbb6f",
          "400": "#e3a64a",
          "500": "#d38a1f",
          "600": "#b97012",
          "700": "#965a14",
          "800": "#78470f",
          "900": "#5c360b"
        },
        blue: {
          "50": "#f0f5fb",
          "100": "#dde8f5",
          "200": "#bcd1ea",
          "500": "#3f7cbf",
          "600": "#2a62a3",
          "700": "#235189",
          "800": "#1d4677",
          "900": "#153459"
        },
        yellow: {
          "50": "#fdf9ec",
          "100": "#faf0cc",
          "200": "#f1dd96",
          "500": "#c9a014",
          "600": "#a8820f",
          "700": "#8a6a0c",
          "800": "#6f550a",
          "900": "#54410a"
        },
        accent: {
          blue: "#153561",
          navy: "#0a1d38",
          gold: "#d38a1f",
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        display: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
      fontSize: {
        xs: [
          "0.75rem",
          {
            lineHeight: "1rem",
          },
        ],
        sm: [
          "0.875rem",
          {
            lineHeight: "1.25rem",
          },
        ],
        base: [
          "1rem",
          {
            lineHeight: "1.5rem",
          },
        ],
        lg: [
          "1.125rem",
          {
            lineHeight: "1.75rem",
          },
        ],
        xl: [
          "1.25rem",
          {
            lineHeight: "1.75rem",
          },
        ],
        "2xl": [
          "1.5rem",
          {
            lineHeight: "2rem",
          },
        ],
        "3xl": [
          "1.875rem",
          {
            lineHeight: "2.25rem",
          },
        ],
        "4xl": [
          "2.25rem",
          {
            lineHeight: "2.5rem",
          },
        ],
        "5xl": [
          "3rem",
          {
            lineHeight: "1",
          },
        ],
        "6xl": [
          "3.75rem",
          {
            lineHeight: "1",
          },
        ],
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
        slideUp: {
          "0%": {
            transform: "translateY(10px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
          },
        },
      },
      boxShadow: {
        DEFAULT: "0 1px 2px 0 rgb(10 29 56 / 0.06), 0 1px 3px 0 rgb(10 29 56 / 0.08)",
        sm: "0 1px 2px 0 rgb(10 29 56 / 0.05)",
        md: "0 2px 6px -1px rgb(10 29 56 / 0.08), 0 2px 4px -2px rgb(10 29 56 / 0.06)",
        lg: "0 8px 20px -6px rgb(10 29 56 / 0.14), 0 3px 8px -4px rgb(10 29 56 / 0.08)",
        xl: "0 16px 32px -10px rgb(10 29 56 / 0.18), 0 6px 12px -6px rgb(10 29 56 / 0.08)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
