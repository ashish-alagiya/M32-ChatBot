// Image exports for the flight booking application
export const images = {
  // App branding
  appLogo: require('./appLogo.png'),
} as const;

export type ImageName = keyof typeof images;
