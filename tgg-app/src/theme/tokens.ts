export const colorsLight = {
  brand: '#1E4D3A', // vert anneau logo
  brandDark: '#163C2C',
  brandLight: '#9AC7B2',
  brandMuted: '#2E6A52',
  accent: '#F28C28', // orange coeur
  text: '#1C2A24',
  textMuted: '#5D6F68',
  textOnDark: '#FFFFFF',
  background: '#FFF5E6', // crème chaude
  surface: '#FFFFFF',
  surfaceMuted: '#FFF9EF',
  border: '#F0E6D8',
  borderMuted: '#F5EBDD',
  danger: '#E5484D',
  warning: '#FFB020',
  success: '#1CB28A',
  info: '#2E6ADF',
  onBrand: '#FFFFFF',
};

export const colorsDark = {
  brand: '#1C6148',
  brandDark: '#134A36',
  brandLight: '#5AA186',
  brandMuted: '#2A7659',
  accent: '#FF9A3D',
  text: '#F4FBFA',
  textMuted: '#B7D2CD',
  textOnDark: '#F7FFFD',
  background: '#0F1412',
  surface: '#16211C',
  surfaceMuted: '#1C2A24',
  border: '#253830',
  borderMuted: '#1F2F28',
  danger: '#FF7A7F',
  warning: '#FFD173',
  success: '#6BE4C7',
  info: '#7FB3FF',
  onBrand: '#0E1514',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const typography = {
  body: { fontSize: 16 },
  small: { fontSize: 14 },
  caption: { fontSize: 12 },
  title: { fontSize: 22, fontWeight: '700' as const },
  headline: { fontSize: 28, fontWeight: '800' as const },
  button: { fontSize: 17, fontWeight: '600' as const },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
};

export const motion = {
  duration: {
    xfast: 80,
    fast: 140,
    normal: 200,
    slow: 300,
  },
  easing: {
    standard: (t: number) => t * t * (3 - 2 * t), // smoothstep
  },
};

export type Tokens = {
  colors: typeof colorsLight;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  shadows: typeof shadows;
  motion: typeof motion;
};

export const tokens = {
  light: { colors: colorsLight, spacing, radius, typography, shadows, motion } as Tokens,
  dark: { colors: colorsDark, spacing, radius, typography, shadows, motion } as Tokens,
};

// Back-compat named exports used across the app (light by default)
export const colors = colorsLight;

// Gradients commonly used in headers/CTA backgrounds
export const brandGradient = [colorsLight.brand, colorsLight.brandDark] as const;

