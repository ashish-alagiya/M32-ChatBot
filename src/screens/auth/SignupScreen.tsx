import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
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
import { SignupCredentials } from '../../types/auth';
import GradientBackground from '../../components/GradientBackground';
import { TextInput, Button, Logo } from '../../components/ui';
import { icons } from '../../assets';
import { 
  validateEmail, 
  validatePassword, 
  validateUsername, 
  validateConfirmPassword
} from '../../utils/validation';

const SignupScreen: React.FC = () => {
  const { theme } = useTheme();
  const { signup, isLoading, error, clearAuthError } = useAuth();
  const navigation = useNavigation();
  
  const [formData, setFormData] = useState<SignupCredentials>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleInputChange = (field: keyof SignupCredentials, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear field error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
    
    // Clear auth error when user starts typing
    if (error) {
      clearAuthError();
    }
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    console.log('Validating form with data:', formData);
    
    const usernameValidation = validateUsername(formData.username);
    if (!usernameValidation.isValid) {
      newErrors.username = usernameValidation.error;
      console.log('Username validation failed:', usernameValidation.error);
    }
    
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      newErrors.email = emailValidation.error;
      console.log('Email validation failed:', emailValidation.error);
    }
    
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.error;
      console.log('Password validation failed:', passwordValidation.error);
    }
    
    const confirmPasswordValidation = validateConfirmPassword(formData.password, formData.confirmPassword);
    if (!confirmPasswordValidation.isValid) {
      newErrors.confirmPassword = confirmPasswordValidation.error;
      console.log('Confirm password validation failed:', confirmPasswordValidation.error);
    }
    
    console.log('Validation errors:', newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const handleSignup = async () => {
    console.log('Signup button pressed');
    console.log('Form data:', formData);
    
    if (!validateForm()) {
      console.log('Validation failed');
      return;
    }

    console.log('Validation passed, calling signup API');
    try {
      await signup(formData).unwrap();
      console.log('Signup successful');
    } catch (error) {
      console.log('Signup error:', error);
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
          <Logo size="medium" />
          <Text style={styles.title}>{strings.auth.signupTitle}</Text>
          <Text style={styles.subtitle}>{strings.auth.signupSubtitle}</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            label={strings.fields.username}
            placeholder={strings.fields.username}
            value={formData.username}
            onChangeText={(value) => handleInputChange('username', value)}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            error={errors.username}
            leftIcon={<Image source={icons.user} style={styles.icon} />}
          />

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

          <TextInput
            label={strings.fields.confirmPassword}
            placeholder={strings.fields.confirmPassword}
            value={formData.confirmPassword}
            onChangeText={(value) => handleInputChange('confirmPassword', value)}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            error={errors.confirmPassword}
            rightIcon={
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Image 
                  source={showConfirmPassword ? icons.view : icons.hidden} 
                  style={styles.icon} 
                />
              </TouchableOpacity>
            }
          />

       
          <View style={{marginTop: 30, marginBottom:30}}>
          <Button
            title={strings.auth.signup}
            onPress={handleSignup}
            loading={isLoading}
            disabled={isLoading}
            fullWidth
            size="large"
            />
            </View>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              {strings.auth.alreadyHaveAccount}{' '}
            </Text>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Login' as never);
              }}
              disabled={isLoading}
            >
              <Text style={styles.loginLink}>
                {strings.auth.signInHere}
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
    alignItems: 'center',
    marginBottom: getResponsiveMargin(32),
    paddingVertical: getResponsivePadding(20),
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.tertiary,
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
  inputContainer: {
    marginBottom: getResponsiveMargin(16),
  },
  label: {
    fontSize: getResponsiveFontSize(14),
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(8),
  },
  dateInput: {
    borderWidth: 1,
    borderColor: theme.colors.border.medium,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(14),
    backgroundColor: theme.colors.background.white,
    ...theme.shadows.sm,
  },
  dateText: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.primary,
  },
  placeholderText: {
    color: theme.colors.text.tertiary,
  },
  termsContainer: {
    marginBottom: getResponsiveMargin(32),
  },
  termsText: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    flex: 1,
    lineHeight: getResponsiveFontSize(20),
  },
  termsLink: {
    color: theme.colors.primary[500],
    fontWeight: theme.typography.fontWeight.medium,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
  },
  loginLink: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.primary[500],
    fontWeight: theme.typography.fontWeight.semibold,
  },
});

export default SignupScreen;
