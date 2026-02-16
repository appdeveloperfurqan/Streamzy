import { hp } from './spacing';

export const typography = {
  h1: {
    fontSize: hp(4),
    fontWeight: '700' as const,
  },
  h2: {
    fontSize: hp(3),
    fontWeight: '700' as const,
  },
  h3: {
    fontSize: hp(2.5),
    fontWeight: '600' as const,
  },
  bodyLarge: {
    fontSize: hp(2.2),
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontSize: hp(1.8),
    fontWeight: '400' as const,
  },
  bodySmall: {
    fontSize: hp(1.5),
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: hp(1.2),
    fontWeight: '400' as const,
  },
  button: {
    fontSize: hp(1.8),
    fontWeight: '600' as const,
  },
};

export type TypographyVariant = keyof typeof typography;