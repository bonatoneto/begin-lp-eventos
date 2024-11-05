import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAD6E6",
        "primary-violet": "#252A61",
        "red-light": "#FDF2F7",
        lemon: "#FFF8E4",
        "dark-green": "#275432",
        "dark-red": "#542B3D",
        "medium-red": "#6C384F",
        "medium-green": "#56BA6F",
        "light-green": "#F2F5D7",
        "secondary-light-green": "#EEF8F1",
        "light-yellow": "#FFF0C8",
        "primary-yellow": "#FED04C",
        charcoal: "#2E2E2E"
      },
    },
    fontFamily: {
      "red-hat-display": "var(--red-hat-display)"
    },
    backgroundImage: {
      "wave-1": "url('/img/background/wave_1.svg')",
      "wave-1-mobile": "url('/img/background/wave_1_mobile.svg')",
      "wave-2": "url('/img/background/wave_2.svg')",
      "wave-2-mobile": "url('/img/background/wave_2_mobile.svg')",
      "wave-3": "url('/img/background/vector.svg')",
      "wave-3-mobile": "url('/img/background/wave_3_mobile.svg')"
    },
    animation: {
      'marquee': 'marquee 60s linear infinite',
      'float': 'float 5s ease-in-out infinite',
      'float-horizontal': 'float-horizontal 5s ease-in-out infinite',
    },
    keyframes: {
      marquee: {
        '0%': { transform: 'translateX(0%)' },
        '100%': { transform: 'translateX(-400%)' },
      },
      float: {
        '0%, 100%': { transform: 'translateY(0)' },
        '50%': { transform: 'translateY(-20px)' },
      },
      'float-horizontal': {
        '0%, 100%': { transform: 'translateX(0)' },
        '50%': { transform: 'translateX(-20px)' },
      },
    },
  },
  plugins: [],
};
export default config;
