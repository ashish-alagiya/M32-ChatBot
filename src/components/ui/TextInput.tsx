import React from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';

interface TextInputProps extends RNTextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  containerStyle?: any;
}

const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  style,
  ...props
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <View style={styles.inputContainer}>
        {leftIcon && (
          <View style={styles.leftIconContainer}>
            {leftIcon}
          </View>
        )}
        
        <RNTextInput
          style={[
            styles.input,
            leftIcon && styles.inputWithLeftIcon,
            rightIcon && styles.inputWithRightIcon,
            error && styles.inputError,
            style,
          ]}
          placeholderTextColor={theme.colors.text.tertiary}
          {...props}
        />
        
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    marginBottom: getResponsiveMargin(16),
  },
  label: {
    fontSize: getResponsiveFontSize(14),
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(8),
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border.medium,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(14),
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background.white,
    ...theme.shadows.sm,
  },
  inputWithLeftIcon: {
    paddingLeft: getResponsivePadding(50),
  },
  inputWithRightIcon: {
    paddingRight: getResponsivePadding(50),
  },
  inputError: {
    borderColor: theme.colors.error[500],
  },
  leftIconContainer: {
    position: 'absolute',
    left: getResponsivePadding(16),
    zIndex: 1,
    padding: getResponsivePadding(4),
  },
  rightIconContainer: {
    position: 'absolute',
    right: getResponsivePadding(16),
    zIndex: 1,
    padding: getResponsivePadding(4),
  },
  errorText: {
    fontSize: getResponsiveFontSize(12),
    color: theme.colors.error[500],
    marginTop: getResponsiveMargin(4),
  },
});

export default TextInput;
