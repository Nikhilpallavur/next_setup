import type { Config } from "tailwindcss";
import type { PluginAPI } from "tailwindcss/plugin";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",

  theme: {
    extend: {
      /* ---------- Colors ---------- */
      colors: {
        bg: "var(--bg)",
        "bg-secondary": "var(--bg-secondary)",

        text: "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",

        card: "var(--card-bg)",
        border: "var(--border-color)",

        button: "var(--button-bg)",
        "button-text": "var(--button-text)",

        accent: "var(--accent)",
      },
      /* ---------- Font Sizes ---------- */
      fontSize: {
        "placeholder-base": "16px",

        "5rem": "80px",
        "4rem": "64px",

        ".5-rem": "clamp(.3rem, 2vw + .4rem, .5rem)",
        "1-rem": "clamp(.5rem, 2vw + .8rem, 1rem)",
        "1.5-rem": "clamp(1rem, 2vw + 1.7rem, 1.5rem)",
        "2-rem": "clamp(1rem, 1.5rem, 2rem)",
        "3-rem": "clamp(1.5rem, 2vw + 1.7rem, 3rem)",
        "4-rem": "clamp(3rem, 2.5rem + 1vw, 4rem)",
        "5-rem": "clamp(4rem, 2.5rem + 1vw, 5rem)",
        "6-rem": "clamp(4.5rem, 2.5rem + 1vw, 5.5rem)",

        "header-medium": "clamp(2rem, 4.68vw, 3.579rem)",
        "header-normal": "clamp(1.8rem, 2.8vw, 2.6875rem)",
        "header-regular": "clamp(1.321rem, 2.87vw, 2.6875rem)",
        "header-small": "clamp(1rem, 1.6vw, 1.1875rem)",

        "subheader-normal": "clamp(0.957rem, 2.11vw, 1.4275rem)",
        "subheader-small": "clamp(0.875rem, 1.04vw, 0.75rem)",

        "content-text-medium": "clamp(1.243rem, 2vw, 1.6335rem)",
        "content-text-normal": "clamp(1.1rem, 1.6vw, 1.3875rem)",
        "content-text-small": "clamp(0.923rem, 1.6vw, 1.1rem)",
        "content-text-very-small": "clamp(0.7875rem, 1.07vw, 0.8875rem)",

        "highlight-text-normal": "clamp(1.551rem, 2.87vw, 2.6875rem)",
        "highlight-text-medium": "clamp(2rem, 4.68vw, 3.579rem)",

        "button-text-normal": "clamp(0.925rem, 2.11vw, 1.1875rem)",
        "button-text-large": "clamp(1.25rem, 3.5vw, 3.2875rem)",
      },

      spacing: {
        /* =========================
     BUTTON SPACING
     ========================= */

        "button-x-xs": "clamp(10px, 1.2vw, 14px)",
        "button-x-sm": "clamp(12px, 1.6vw, 18px)",
        "button-x-md": "clamp(16px, 2vw, 24px)", // DEFAULT
        "button-x-lg": "clamp(20px, 2.4vw, 28px)",
        "button-x-xl": "clamp(24px, 3vw, 36px)",

        "button-y-xs": "clamp(6px, 0.8vw, 10px)",
        "button-y-sm": "clamp(8px, 1.2vw, 12px)",
        "button-y-md": "clamp(10px, 1.5vw, 14px)", // DEFAULT
        "button-y-lg": "clamp(12px, 1.8vw, 18px)",
        "button-y-xl": "clamp(14px, 2.2vw, 22px)",

        /* =========================
     CARD SPACING
     ========================= */

        "card-x-xs": "clamp(12px, 2vw, 16px)",
        "card-x-sm": "clamp(16px, 2.5vw, 20px)",
        "card-x-md": "clamp(16px, 3vw, 32px)", // DEFAULT
        "card-x-lg": "clamp(24px, 4vw, 40px)",
        "card-x-xl": "clamp(32px, 5vw, 56px)",

        "card-y-xs": "clamp(12px, 2vw, 16px)",
        "card-y-sm": "clamp(14px, 2.5vw, 20px)",
        "card-y-md": "clamp(16px, 3vw, 28px)", // DEFAULT
        "card-y-lg": "clamp(24px, 4vw, 36px)",
        "card-y-xl": "clamp(32px, 5vw, 48px)",

        /* =========================
     HEADER / FOOTER SPACING
     ========================= */

        "header-x-xs": "clamp(12px, 4vw, 20px)",
        "header-x-sm": "clamp(16px, 5vw, 32px)",
        "header-x-md": "clamp(20px, 6.43vw, 111px)", // DEFAULT
        "header-x-lg": "clamp(32px, 8vw, 160px)",
        "header-x-xl": "clamp(48px, 10vw, 220px)",

        "header-y-xs": "clamp(8px, 1.5vw, 12px)",
        "header-y-sm": "clamp(10px, 2vw, 16px)",
        "header-y-md": "clamp(12px, 2vw, 20px)", // DEFAULT
        "header-y-lg": "clamp(16px, 3vw, 28px)",
        "header-y-xl": "clamp(20px, 4vw, 40px)",
      },
      /* ---------- Line Height ---------- */
      lineHeight: {
        "4": "80px",
        "5.5": "90px",
      },

      /* ---------- Spacing ---------- */
      padding: {
        horizontal: "clamp(20px, 6.43vw, 111px)",
      },

      /* ---------- Radius ---------- */
      borderRadius: {
        "card-radius": "20px",
        "30px": "30px",
      },

      /* ---------- Fonts ---------- */
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        "noto-sans": ["Noto Sans", "sans-serif"],
      },

      /* ---------- Shadows ---------- */
      boxShadow: {
        "btn-shadow": "0px 0px 6px 1px rgba(115, 155, 194, 0.20)",
        header: "0px 0px 10px 1px #FAE9C050",
        card: "0px 0px 10px 1px #FAE9C050",
      },

      /* ---------- Animations ---------- */
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-100% 0" },
          "100%": { backgroundPosition: "100% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },

      /* ---------- Transitions ---------- */
      transitionProperty: {
        "btn-transition": "all 0.2s ease-in",
        "btn-new-chat": "all .5s cubic-bezier(0.165, 0.84, 0.44, 1)",
      },

      /* ---------- Screens ---------- */
      screens: {
        tv: "2080px",
      },
    },
  },

  /* ---------- Custom Utilities ---------- */
  plugins: [
    function ({ addUtilities }: PluginAPI) {
      addUtilities({
        ".radial-gradient": {
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          backgroundImage: "radial-gradient(51.69% 50% at 48.31% 50%, #fae9c0 0%, #b2a697 100%)",
        },
        ".orange-gradient": {
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          backgroundImage: "linear-gradient(to right, #B78050 0%, #DECFB0 100%)",
        },
      });
    },
  ],
};

export default config;
