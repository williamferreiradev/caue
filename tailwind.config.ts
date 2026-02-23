import type { Config } from 'tailwindcss'

export default {
    content: [
        "./app/**/*.{vue,js,ts,jsx,tsx}",
        "./components/**/*.{vue,js,ts,jsx,tsx}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
    ],
    theme: {
        extend: {
            colors: {
                premium: {
                    gold: {
                        DEFAULT: '#D4AF37',
                        50: '#FBF7E9',
                        100: '#F7EFCF',
                        200: '#EEDD9C',
                        300: '#E5CB69',
                        400: '#DDB936',
                        500: '#D4AF37',
                        600: '#AA8C2C',
                        700: '#806921',
                        800: '#554616',
                        900: '#2B230B',
                        950: '#151105',
                    },
                    charcoal: {
                        DEFAULT: '#121212',
                        50: '#404040',
                        100: '#383838',
                        200: '#2B2B2B',
                        300: '#212121',
                        400: '#1A1A1A',
                        500: '#121212',
                        600: '#0F0F0F',
                        700: '#0A0A0A',
                        800: '#050505',
                        900: '#000000',
                    },
                    wood: {
                        DEFAULT: '#8B4513',
                        50: '#F0E4DC',
                        100: '#E2CAB9',
                        200: '#C79673',
                        300: '#AC612D',
                        400: '#9B531F',
                        500: '#8B4513',
                        600: '#6D360F',
                        700: '#4F270B',
                        800: '#311907',
                        900: '#130A03',
                    },
                    cream: {
                        DEFAULT: '#F5F5DC',
                        50: '#FFFFFF',
                        100: '#FFFFFD',
                        200: '#FFFBF3',
                        300: '#FFF7E9',
                        400: '#FBF7E2',
                        500: '#F5F5DC',
                        600: '#E7E7B5',
                        700: '#D9D98E',
                        800: '#CBCA67',
                        900: '#BCBC40',
                    }
                }
            },
            fontFamily: {
                sans: ['Outfit', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
                serif: ['Playfair Display', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
            }
        },
    },
    plugins: [],
} satisfies Config
