import React from 'react';
import {
  TouchableOpacity,
  Image,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { icons } from '../../assets/icons';

interface BackButtonProps extends TouchableOpacityProps {
  onPress?: () => void;
  style?: ViewStyle;
}

const BackButton: React.FC<BackButtonProps> = ({
  onPress,
  style,
  ...props
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={[styles.backButton, style]}
      onPress={onPress}
      {...props}
    >
      <Image source={icons.backArrow} style={styles.backIcon} />
    </TouchableOpacity>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.background.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.primary,
  },
});

export default BackButton;
