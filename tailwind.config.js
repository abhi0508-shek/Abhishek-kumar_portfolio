/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 0 1px rgba(214, 255, 62, 0.16), 0 20px 60px rgba(4, 10, 24, 0.55)",
        soft: "0 24px 70px rgba(4, 10, 24, 0.42)",
      },
      colors: {
        accent: "#D6FF3E",
        base: "#0B1220",
        "base-deep": "#060B14",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontFamily: {
        display: ["Sora", "Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at center, rgba(59, 130, 246, 0.26) 0%, rgba(34, 197, 94, 0.12) 38%, rgba(11, 18, 32, 0) 72%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(214, 255, 62, 0.16)" },
          "50%": { boxShadow: "0 0 0 8px rgba(214, 255, 62, 0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
