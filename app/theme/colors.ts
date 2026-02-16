export const palette = {
  accentPrimary: '#FF2D55',
  accentSecondary: '#7C3AED',
};

export const darkTheme = {
  background: '#0F0F12',
  card: '#18181C',
  surface: '#1F1F25',
  textPrimary: '#FFFFFF',
  textSecondary: '#A1A1AA',
  border: '#2A2A30',
  accentPrimary: palette.accentPrimary,
  accentSecondary: palette.accentSecondary,
};

export const lightTheme = {
  background: '#FFFFFF',
  card: '#F8F8FA',
  surface: '#F1F1F4',
  textPrimary: '#111111',
  textSecondary: '#555555',
  border: '#E4E4E7',
  accentPrimary: palette.accentPrimary,
  accentSecondary: palette.accentSecondary,
};

export type ThemeColors = typeof lightTheme;