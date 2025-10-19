// Icon exports for the flight booking application
export const icons = {
  // User interface icons
  user: require('./user.png'),
  email: require('./email.png'),
  view: require('./view.png'),
  hidden: require('./hidden.png'),
  backArrow: require('./backArrow.png'),
} as const;

export type IconName = keyof typeof icons;
