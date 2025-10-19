import { colors, getColors, ColorScheme } from './colors';
import { typography } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

export const createTheme = (colorScheme: ColorScheme) => ({
  colors: colorScheme,
  typography,
  spacing,
  borderRadius,
  shadows,
});

export const theme = createTheme(colors);

export type Theme = ReturnType<typeof createTheme>;
export { colors, typography, spacing, borderRadius, shadows, getColors };
