import React from 'react';
import {
  View,
  Image,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveMargin } from '../../utils/responsive';
import { images } from '../../assets';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
}

const Logo: React.FC<LogoProps> = ({
  size = 'medium',
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
      <View style={[styles.logoContainer, styles[`${size}Container`]]}>
        <Image
          source={images.appLogo}
          style={[styles.logo, styles[`${size}Logo`]]}
          resizeMode="contain"
        />
      </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({

  logoContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.lg,
    borderWidth: 2,
    borderColor: theme.colors.primary[200],
  },
  logo: {
    width: '90%',
    height: '90%',
    borderRadius: 50,
    marginLeft: getResponsiveMargin(5),
  },
  smallContainer: {
    width: 60,
    height: 60,
  },
  mediumContainer: {
    width: 80,
    height: 80,
  },
  largeContainer: {
    width: 100,
    height: 100,
  },
  
  smallLogo: {},
  mediumLogo: {},
  largeLogo: {},
});

export default Logo;
