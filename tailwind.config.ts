// tailwind.config.ts - For Tailwind CSS v4
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  
  // Minimal theme extension since most is in CSS
  theme: {
    extend: {
      // Add any theme extensions that can't be done in CSS
      borderRadius: {
        "card-radius": "20px",
        "30px": "30px",
      },
      
      boxShadow: {
        "btn-shadow": "0px 0px 6px 1px rgba(115, 155, 194, 0.20)",
        header: "0px 0px 10px 1px #FAE9C050",
        card: "0px 0px 10px 1px #FAE9C050",
      },
      
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-100% 0" },
          "100%": { backgroundPosition: "100% 0" },
        },
      },
      
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
      
      transitionProperty: {
        "btn-transition": "all 0.2s ease-in",
        "btn-new-chat": "all .5s cubic-bezier(0.165, 0.84, 0.44, 1)",
      },
      
      screens: {
        tv: "2080px",
      },
    },
  },
  
  // Plugins are less necessary in v4
  plugins: [],
};

export default config;