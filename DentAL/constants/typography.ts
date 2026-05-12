import { StyleSheet } from 'react-native';

export const FontFamily = {
  lexend: 'Lexend_400Regular',
  lexendMedium: 'Lexend_500Medium',
  lexendSemiBold: 'Lexend_600SemiBold',
  inter: 'Inter_400Regular',
  interMedium: 'Inter_500Medium',
  interSemiBold: 'Inter_600SemiBold',
} as const;

export const Typography = StyleSheet.create({
  headlineXL: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 36,
    letterSpacing: -0.56,
  },
  headlineLG: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.22,
  },
  headlineMD: {
    fontFamily: 'Lexend_500Medium',
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 24,
  },
  bodyLG: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodyMD: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  labelLG: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  labelSM: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    letterSpacing: 0.24,
  },
});

export const Spacing = {
  marginPage: 20,
  gutterGrid: 16,
  stackSM: 8,
  stackMD: 16,
  stackLG: 24,
  sectionGap: 40,
} as const;

export const Radii = {
  sm: 4,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;