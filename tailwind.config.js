import defaultTheme from 'laravel-vite-plugin/inertia-helpers';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],
    theme: {
        extend: {
            // Criando classes utilitárias customizadas que usam nossas variáveis CSS
            colors: {
                rpgBg: 'var(--bg-principal)',
                rpgCard: 'var(--bg-card)',
                rpgCardHover: 'var(--bg-card-hover)',
                rpgText: 'var(--cor-texto)',
                rpgMuted: 'var(--cor-mutado)',
                rpgAccent: 'var(--cor-acento)',
                rpgAccentHover: 'var(--cor-acento-hover)',
            },
            borderRadius: {
                rpgRadius: 'var(--rpg-radius)',
            }
        },
    },
    plugins: [],
};