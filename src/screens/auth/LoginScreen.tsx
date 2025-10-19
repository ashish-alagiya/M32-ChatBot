import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { strings } from '../../localization/strings';
import { 
  getResponsiveFontSize, 
  getResponsivePadding, 
  getResponsiveMargin,
  hp 
} from '../../utils/responsive';
import { LoginCredentials } from '../../types/auth';
import GradientBackground from '../../components/GradientBackground';
import { Logo, TextInput, Button } from '../../components/ui';
import { icons } from '../../assets';
import { validateEmail, validatePassword } from '../../utils/validation';

const LoginScreen: React.FC = () => {
  const { theme } = useTheme();
  const { login, isLoading, error, clearAuthError } = useAuth();
  const navigation = useNavigation();
  
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleInputChange = (field: keyof LoginCredentials, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
    
    if (error) {
      clearAuthError();
    }
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      newErrors.email = emailValidation.error;
    }
    
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.error;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await login(formData).unwrap();
    } catch (error) {
      Alert.alert(strings.common.error, error as string);
    }
  };

  const styles = createStyles(theme);

  return (
    <GradientBackground>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
        <View style={styles.header}>
          <Logo size="large" />
          <Text style={styles.title}>{strings.auth.loginTitle}</Text>
          <Text style={styles.subtitle}>{strings.auth.loginSubtitle}</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            label={strings.fields.email}
            placeholder={strings.fields.email}
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            error={errors.email}
            leftIcon={<Image source={icons.email} style={styles.icon} />}
          />

          <TextInput
            label={strings.fields.password}
            placeholder={strings.fields.password}
            value={formData.password}
            onChangeText={(value) => handleInputChange('password', value)}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            error={errors.password}
            rightIcon={
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Image 
                  source={showPassword ? icons.view : icons.hidden} 
                  style={styles.icon} 
                />
              </TouchableOpacity>
            }
          />

          <Button
          style={{marginTop: 50}}
            title={strings.auth.login}
            onPress={handleLogin}
            loading={isLoading}
            disabled={isLoading}
            fullWidth
            size="large"
          />

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              {strings.auth.dontHaveAccount}{' '}
            </Text>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Signup' as never);
              }}
              disabled={isLoading}
            >
              <Text style={styles.signupLink}>
                {strings.auth.signUpHere}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: getResponsivePadding(24),
    paddingTop: hp(5),
    paddingBottom: getResponsivePadding(32),
  },
  header: {
    marginBottom: getResponsiveMargin(40),
    paddingVertical: getResponsivePadding(20),
  },
  title: {
    fontSize: getResponsiveFontSize(32),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: getResponsiveMargin(8),
  },
  subtitle: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: getResponsiveFontSize(24),
  },
  form: {
    flex: 1,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.tertiary,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: getResponsiveMargin(32),
  },
  forgotPasswordButton: {
    padding: getResponsivePadding(4),
  },
  forgotPasswordText: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.primary[500],
    fontWeight: theme.typography.fontWeight.medium,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  signupText: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
  },
  signupLink: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.primary[500],
    fontWeight: theme.typography.fontWeight.semibold,
  },
});

export default LoginScreen;
