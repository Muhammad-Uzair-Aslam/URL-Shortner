import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backdropBlur: {
        xs: "2px", 
      },
      boxShadow: {
        'md': '0 8px 20px rgba(20, 78, 227, 0.4)',  
        'lg': '0 15px 40px rgba(20, 78, 227, 0.5)',  
      },
      animation: {
        fade458: "fade458 1s linear infinite",
      },
      keyframes: {
        fade458: {
          from: { opacity: "1" },
          to: { opacity: "0.25" },
        },
      },
      colors: {
        primary: '#1E1E2F',
        secondary: '#2C2C3A',
        accent: '#6C63FF',
        success: '#4CAF50',
        warning: '#FFC107',
        danger: '#F44336',
        electricBlue: '#144EE3',
        darkSlate: '#181E29',
        darkGray:'#0B101B',
        midnightSlate: '#1A1F2E',
        lightOrange:'#FF6B6B',
        lightBlue:'#0066FF',
        lightSlate:'#353C4A',
        forestGreen: '#1EB036',
        goldenAmber: '#B0901E',
        lightGreen:'#1EB036',
        golden:'#B0901E',
        dark:'#0B101B',
        deepNavy:'#1A2333',
        softSilver:'#C9CED6'
      },
      opacity: {
        14: '0.14', 
        19: '0.19', 
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(to right, #144EE3, #EB568E, #A353AA, #144EE3)',
      },
    },
  },
  plugins: [],
} satisfies Config;
