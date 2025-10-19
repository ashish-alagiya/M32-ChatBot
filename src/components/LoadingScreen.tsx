import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getResponsiveFontSize, getResponsiveMargin } from '../utils/responsive';

const LoadingScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary[500]} />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background.primary,
  },
  text: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
    marginTop: getResponsiveMargin(16),
  },
});

export default LoadingScreen;
