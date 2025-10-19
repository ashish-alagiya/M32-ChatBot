import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 12 Pro)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Device type detection
export const isTablet = () => {
  const pixelDensity = PixelRatio.get();
  const adjustedWidth = SCREEN_WIDTH * pixelDensity;
  const adjustedHeight = SCREEN_HEIGHT * pixelDensity;
  
  if (pixelDensity < 2 && (adjustedWidth >= 1000 || adjustedHeight >= 1000)) {
    return true;
  }
  
  return adjustedWidth >= 1920 && adjustedHeight >= 1080;
};

export const isSmallDevice = () => SCREEN_WIDTH < 375;
export const isLargeDevice = () => SCREEN_WIDTH > 414;

// Responsive width calculation
export const wp = (percentage: number): number => {
  return (SCREEN_WIDTH * percentage) / 100;
};

// Responsive height calculation
export const hp = (percentage: number): number => {
  return (SCREEN_HEIGHT * percentage) / 100;
};

// Scale font size based on screen width
export const scaleFontSize = (size: number): number => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

// Scale dimensions based on screen width
export const scaleWidth = (size: number): number => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

// Scale dimensions based on screen height
export const scaleHeight = (size: number): number => {
  const scale = SCREEN_HEIGHT / BASE_HEIGHT;
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

// Get responsive padding
export const getResponsivePadding = (basePadding: number) => {
  if (isSmallDevice()) {
    return basePadding * 0.8;
  } else if (isLargeDevice()) {
    return basePadding * 1.2;
  } else if (isTablet()) {
    return basePadding * 1.5;
  }
  return basePadding;
};

// Get responsive margin
export const getResponsiveMargin = (baseMargin: number) => {
  if (isSmallDevice()) {
    return baseMargin * 0.8;
  } else if (isLargeDevice()) {
    return baseMargin * 1.2;
  } else if (isTablet()) {
    return baseMargin * 1.5;
  }
  return baseMargin;
};

// Get responsive font size
export const getResponsiveFontSize = (baseFontSize: number) => {
  if (isSmallDevice()) {
    return scaleFontSize(baseFontSize * 0.9);
  } else if (isLargeDevice()) {
    return scaleFontSize(baseFontSize * 1.1);
  } else if (isTablet()) {
    return scaleFontSize(baseFontSize * 1.3);
  }
  return scaleFontSize(baseFontSize);
};

// Get responsive icon size
export const getResponsiveIconSize = (baseIconSize: number) => {
  if (isSmallDevice()) {
    return scaleWidth(baseIconSize * 0.8);
  } else if (isLargeDevice()) {
    return scaleWidth(baseIconSize * 1.2);
  } else if (isTablet()) {
    return scaleWidth(baseIconSize * 1.5);
  }
  return scaleWidth(baseIconSize);
};

// Screen dimensions
export const screenDimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  isTablet: isTablet(),
  isSmallDevice: isSmallDevice(),
  isLargeDevice: isLargeDevice(),
};

// Breakpoints
export const breakpoints = {
  small: 375,
  medium: 414,
  large: 768,
  xlarge: 1024,
} as const;

// Media query helpers
export const mediaQuery = {
  isSmall: () => SCREEN_WIDTH < breakpoints.small,
  isMedium: () => SCREEN_WIDTH >= breakpoints.small && SCREEN_WIDTH < breakpoints.medium,
  isLarge: () => SCREEN_WIDTH >= breakpoints.medium && SCREEN_WIDTH < breakpoints.large,
  isXLarge: () => SCREEN_WIDTH >= breakpoints.large,
  isTablet: () => SCREEN_WIDTH >= breakpoints.large,
};

// Responsive value helper
export const responsiveValue = <T>(values: {
  small?: T;
  medium?: T;
  large?: T;
  xlarge?: T;
  tablet?: T;
}): T => {
  if (isTablet() && values.tablet !== undefined) {
    return values.tablet;
  }
  
  if (mediaQuery.isXLarge() && values.xlarge !== undefined) {
    return values.xlarge;
  }
  
  if (mediaQuery.isLarge() && values.large !== undefined) {
    return values.large;
  }
  
  if (mediaQuery.isMedium() && values.medium !== undefined) {
    return values.medium;
  }
  
  if (mediaQuery.isSmall() && values.small !== undefined) {
    return values.small;
  }
  
  // Fallback to the first available value
  return Object.values(values).find(value => value !== undefined) as T;
};
