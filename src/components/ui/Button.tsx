import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  disabled,
  ...props
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[`${variant}Button`], styles[`${size}Button`]];
    if (fullWidth) baseStyle.push(styles.fullWidth);
    if (disabled) baseStyle.push(styles.disabled);
    return baseStyle;
  };

  const getTextStyle = () => {
    return [styles.text, styles[`${variant}Text`], styles[`${size}Text`]];
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'outline' ? theme.colors.primary[500] : theme.colors.text.inverse} 
          size="small"
        />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  button: {
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary[500],
    ...theme.shadows.lg,
    borderWidth: 2,
    borderColor: theme.colors.primary[300],
  },
  secondaryButton: {
    backgroundColor: theme.colors.background.white,
    borderWidth: 2,
    borderColor: theme.colors.primary[500],
    ...theme.shadows.sm,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary[500],
  },
  dangerButton: {
    backgroundColor: theme.colors.error[500],
    ...theme.shadows.md,
    borderWidth: 2,
    borderColor: theme.colors.error[600],
  },
  smallButton: {
    paddingVertical: getResponsivePadding(8),
    paddingHorizontal: getResponsivePadding(16),
  },
  mediumButton: {
    paddingVertical: getResponsivePadding(16),
    paddingHorizontal: getResponsivePadding(24),
  },
  largeButton: {
    paddingVertical: getResponsivePadding(20),
    paddingHorizontal: getResponsivePadding(32),
  },
  text: {
    fontWeight: theme.typography.fontWeight.semibold,
    textAlign: 'center',
  },
  primaryText: {
    color: theme.colors.text.inverse,
  },
  secondaryText: {
    color: theme.colors.primary[500],
  },
  outlineText: {
    color: theme.colors.primary[500],
  },
  dangerText: {
    color: theme.colors.text.inverse,
  },
  smallText: {
    fontSize: getResponsiveFontSize(14),
  },
  mediumText: {
    fontSize: getResponsiveFontSize(16),
  },
  largeText: {
    fontSize: getResponsiveFontSize(18),
  },
  leftIcon: {
    marginRight: getResponsiveMargin(8),
  },
  rightIcon: {
    marginLeft: getResponsiveMargin(8),
  },
});

export default Button;
