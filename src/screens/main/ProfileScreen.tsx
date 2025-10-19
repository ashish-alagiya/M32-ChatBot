import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  Switch,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import { BackButton } from '../../components/ui';
import { useNavigation } from '@react-navigation/native';
import { strings } from '../../localization/strings';

const ProfileScreen: React.FC = () => {
  const { theme, toggleTheme, isDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const styles = createStyles(theme);
  const navigation = useNavigation();
  const handleLogout = () => {
    Alert.alert(
      strings.profile.logout,
      strings.profile.logoutConfirm,
      [
        { text: strings.buttons.cancel, style: 'cancel' },
        { text: strings.profile.logout, style: 'destructive', onPress: logout }
      ]
    );
  };

  const handleThemeToggle = () => {
    toggleTheme();
    // Status bar will be updated automatically via useEffect in ThemeContext
  };
  const renderUserInfo = () => (
    <View style={styles.userInfoCard}>
      <View style={styles.avatarContainer}>
        {user?.avatar ? (
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {user?.firstName?.charAt(0) || user?.username?.charAt(0) || 'U'}
            </Text>
          </View>
        )}
      </View>
      
      <Text style={styles.userName}>
        {user?.firstName} {user?.lastName}
      </Text>
      <Text style={styles.userEmail}>{user?.email}</Text>
      <Text style={styles.userUsername}>@{user?.username}</Text>
    </View>
  );

  const renderThemeManager = () => (
    <View style={styles.themeCard}>
      <Text style={styles.themeTitle}>{strings.profile.themeSettings}</Text>
      <View style={styles.themeOption}>
        <View style={styles.themeOptionLeft}>
          <Text style={styles.themeIcon}>🌙</Text>
          <View style={styles.themeTextContainer}>
            <Text style={styles.themeOptionTitle}>{strings.profile.darkMode}</Text>
            <Text style={styles.themeOptionSubtitle}>
              {isDarkMode ? strings.profile.currentlyEnabled : strings.profile.currentlyDisabled}
            </Text>
          </View>
        </View>
        <Switch 
          value={isDarkMode} 
          onValueChange={handleThemeToggle}
          trackColor={{ false: theme.colors.border.light, true: theme.colors.primary[300] }}
          thumbColor={isDarkMode ? theme.colors.primary[500] : theme.colors.background.white}
        />
      </View>
    </View>
  );

const onPress = () => {
  navigation.goBack();
};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton style={styles.backButton} onPress={onPress} />
        <Text style={styles.headerTitle}>{strings.profile.title}</Text>
        <View style={styles.headerSpacer} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {renderUserInfo()}
        {renderThemeManager()}

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>{strings.profile.logout}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    backgroundColor: theme.colors.background.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
    ...theme.shadows.sm,
  },
  backButton: {
    marginRight: getResponsiveMargin(8),
  },
  headerTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 60, // Same width as back button to center the title
  },
  scrollContent: {
    padding: getResponsivePadding(16),
  },
  userInfoCard: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.xl,
    padding: getResponsivePadding(24),
    alignItems: 'center',
    marginBottom: getResponsiveMargin(16),
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary[200],
  },
  avatarContainer: {
    marginBottom: getResponsiveMargin(16),
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: getResponsiveFontSize(32),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary[600],
  },
  userName: {
    fontSize: getResponsiveFontSize(24),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(8),
    textAlign: 'center',
  },
  userEmail: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
    marginBottom: getResponsiveMargin(4),
    textAlign: 'center',
  },
  userUsername: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.primary[500],
    fontWeight: theme.typography.fontWeight.medium,
  },
  themeCard: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.xl,
    padding: getResponsivePadding(20),
    marginBottom: getResponsiveMargin(16),
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  themeTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(16),
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  themeIcon: {
    fontSize: getResponsiveFontSize(24),
    marginRight: getResponsiveMargin(12),
  },
  themeTextContainer: {
    flex: 1,
  },
  themeOptionTitle: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(2),
  },
  themeOptionSubtitle: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
  },
  logoutButton: {
    backgroundColor: theme.colors.error[500],
    borderRadius: theme.borderRadius.lg,
    paddingVertical: getResponsivePadding(16),
    marginBottom: getResponsiveMargin(16),
    alignItems: 'center',
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: theme.colors.error[600],
  },
  logoutButtonText: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.inverse,
  },
  demoButton: {
    backgroundColor: theme.colors.primary[100],
    borderRadius: theme.borderRadius.lg,
    paddingVertical: getResponsivePadding(12),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.primary[300],
  },
  demoButtonText: {
    fontSize: getResponsiveFontSize(14),
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.primary[600],
  },
  modalContainer: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
    backgroundColor: theme.colors.background.white,
  },
  modalTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  modalCancelText: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
  },
  modalPlaceholder: {
    width: 60,
  },
  modalContent: {
    flex: 1,
    padding: getResponsivePadding(16),
  },
  modalSubtitle: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: getResponsiveMargin(24),
  },
  demoSection: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    padding: getResponsivePadding(16),
    marginBottom: getResponsiveMargin(16),
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  demoSectionTitle: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(12),
  },
  demoItem: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    marginBottom: getResponsiveMargin(8),
    paddingLeft: getResponsivePadding(8),
  },
});

export default ProfileScreen;
