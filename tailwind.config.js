/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Infinity CoolMaster corporate tokens ----
        'bg-base': '#FFFFFF',
        'bg-soft': '#F1F6F6', // cool pale tint — secondary surfaces
        'text-main': '#0E2438', // navy from the logo wordmark
        'text-muted': '#44586A', // secondary copy
        'brand-green': '#10B981', // energy savings / sustainability
        'brand-blue': '#38BDF8', // chilled water / cooling dynamics
        'brand-green-soft': '#ECFDF5',
        // Darker text shades of the brand colours: they pass WCAG AA (4.5:1)
        // on white and the soft section backgrounds. Use them for any text.
        'brand-green-ink': '#047F5C',
        'brand-blue-ink': '#0275B3',
        'brand-blue-soft': '#F0F9FF',
        navy: '#0E2438',
        'navy-800': '#1C3A55',

        // Translucent helpers
        'navy-a70': 'rgba(15, 23, 42, .7)',
        'navy-a50': 'rgba(15, 23, 42, .5)',
        'navy-a30': 'rgba(15, 23, 42, .3)',
        'white-a10': 'rgba(255, 255, 255, .1)',
        'white-a20': 'rgba(255, 255, 255, .2)',
        'white-a30': 'rgba(255, 255, 255, .3)',
        'white-a70': 'rgba(255, 255, 255, .7)',
        'white-a80': 'rgba(255, 255, 255, .8)',
        'green-a10': 'rgba(16, 185, 129, .1)',
        'blue-a10': 'rgba(56, 189, 248, .1)',

        // Neutral separators / supporting grays (bright palette)
        'sep-pale': '#E3EBEC',
        'sep-light': '#CFDBDD',
        'sep-smoke': '#B4C4C7',
        'title-pale': '#566A7A',
        placeholder: '#94A3B8',
        'title-light': '#566A7A',
        pale: '#F1F6F6',
        'date-light': '#566A7A',
      },
      backgroundImage: {
        // Flat fills. The names are kept because many components use them.
        'gradient-caas': 'linear-gradient(#047F5C, #047F5C)',
        'gradient-caas-soft': 'linear-gradient(#F1F6F6, #F1F6F6)',
        'gradient-hero': 'linear-gradient(#F1F6F6, #F1F6F6)',
      },
      boxShadow: {
        premium: '0 1px 2px rgba(14, 36, 56, .05)',
        'premium-md': '0 6px 20px rgba(14, 36, 56, .10)',
      },
      fontSize: {
        '2xs': '.65rem',
        '2hxl': '1.75rem',
        '3hxl': '2rem',
        '4hxl': '2.5rem',
        '6hxl': '4rem',
      },
    },
  },
  plugins: [],
};
