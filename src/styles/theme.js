export const theme = {
  colors: {
    yellow: '#FFC400',
    yellowDark: '#E0AB00',
    black: '#111111',
    blackSoft: '#1B1B1B',
    white: '#FFFFFF',
    gray100: '#F2F2F2',
    gray300: '#D9D9D9',
    gray700: '#292929',
    textMuted: '#5A5A5A',
    textMutedOnDark: '#B8B8B8',
    danger: '#C62828',
  },
  fonts: {
    display: "'Oswald', 'Arial Narrow', Impact, sans-serif",
    body: "'Inter Variable', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  breakpoints: { sm: '600px', md: '900px', lg: '1200px' },
  headerHeight: '72px',
  // Cada seção ocupa a área visível abaixo do cabeçalho fixo (100vh - cabeçalho).
  sectionMinHeight: 'calc(100vh - 72px)',
  sectionMinHeightSvh: 'calc(100svh - 72px)',
  radius: { sm: '6px', md: '12px', lg: '20px', pill: '999px' },
  shadow: { card: '0 8px 24px rgba(0,0,0,.08)' },
  maxWidth: '1180px',
};

export const media = {
  sm: `@media (min-width: ${theme.breakpoints.sm})`,
  md: `@media (min-width: ${theme.breakpoints.md})`,
  lg: `@media (min-width: ${theme.breakpoints.lg})`,
};
