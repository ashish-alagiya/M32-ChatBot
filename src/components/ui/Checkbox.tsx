import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsiveMargin } from '../../utils/responsive';

interface CheckboxProps {
  checked: boolean;
  onPress: () => void;
  label?: React.ReactNode;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onPress,
  label,
  disabled = false,
  size = 'medium',
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={[styles.container, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={[
        styles.checkbox,
        styles[`${size}Checkbox`],
        checked && styles.checked,
        disabled && styles.disabledCheckbox,
      ]}>
        {checked && (
          <Text style={[styles.checkmark, styles[`${size}Checkmark`]]}>✓</Text>
        )}
      </View>
      
      {label && (
        <View style={styles.labelContainer}>
          {typeof label === 'string' ? (
            <Text style={[
              styles.label,
              styles[`${size}Label`],
              disabled && styles.disabledLabel,
            ]}>
              {label}
            </Text>
          ) : (
            label
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: getResponsiveMargin(12),
  },
  disabled: {
    opacity: 0.6,
  },
  checkbox: {
    borderWidth: 2,
    borderColor: theme.colors.border.medium,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: getResponsiveMargin(12),
    marginTop: 2,
  },
  checked: {
    backgroundColor: theme.colors.primary[500],
    borderColor: theme.colors.primary[500],
  },
  disabledCheckbox: {
    backgroundColor: theme.colors.neutral[200],
    borderColor: theme.colors.neutral[300],
  },
  smallCheckbox: {
    width: 16,
    height: 16,
  },
  mediumCheckbox: {
    width: 20,
    height: 20,
  },
  largeCheckbox: {
    width: 24,
    height: 24,
  },
  checkmark: {
    color: theme.colors.text.inverse,
    fontWeight: theme.typography.fontWeight.bold,
  },
  smallCheckmark: {
    fontSize: getResponsiveFontSize(10),
  },
  mediumCheckmark: {
    fontSize: getResponsiveFontSize(12),
  },
  largeCheckmark: {
    fontSize: getResponsiveFontSize(14),
  },
  labelContainer: {
    flex: 1,
  },
  label: {
    color: theme.colors.text.secondary,
    lineHeight: getResponsiveFontSize(20),
  },
  smallLabel: {
    fontSize: getResponsiveFontSize(12),
  },
  mediumLabel: {
    fontSize: getResponsiveFontSize(14),
  },
  largeLabel: {
    fontSize: getResponsiveFontSize(16),
  },
  disabledLabel: {
    color: theme.colors.text.tertiary,
  },
});

export default Checkbox;
