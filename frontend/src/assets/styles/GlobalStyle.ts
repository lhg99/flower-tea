import { createGlobalStyle } from 'styled-components';

export const theme = {
  colors: {
    primary: 'oklch(0.55 0.12 45)',
    primaryForeground: 'oklch(0.98 0.005 85)',
    secondary: 'oklch(0.95 0.02 90)',
    secondaryLight: 'oklch(0.97 0.01 90)',
    secondaryForeground: 'oklch(0.35 0.02 60)',
    background: 'oklch(0.98 0.005 85)',
    foreground: 'oklch(0.25 0.02 60)',
    surface: 'oklch(1 0 0)',
    border: 'oklch(0.9 0.01 85)',
    text: 'oklch(0.25 0.02 60)',
    textLight: 'oklch(0.35 0.02 60)',
    textMuted: 'oklch(0.5 0.02 60)',
    borderLight: 'oklch(0.92 0.01 85)',
    error: 'oklch(0.55 0.2 25)',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  fonts: {
    primary: "'Geist', sans-serif",
    secondary: "'Geist', sans-serif",
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '2rem',
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  }
};

export const GlobalStyle = createGlobalStyle`
  :root {
    --background: ${theme.colors.background};
    --foreground: ${theme.colors.foreground};
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: ${theme.colors.background};
    color: ${theme.colors.foreground};
    font-family: ${theme.fonts.primary};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export default GlobalStyle;
