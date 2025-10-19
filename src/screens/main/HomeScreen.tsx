import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import { Logo } from '../../components/ui';
import { strings } from '../../localization/strings';

const { width: screenWidth } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme, isDarkMode } = useTheme();
  const { user } = useAuth();
  const styles = createStyles(theme);

  const handleChatPress = () => {
    navigation.navigate('Chat' as never);
  };

  const handleSessionsPress = () => {
    navigation.navigate('Sessions' as never);
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile' as never);
  };
  const renderHeroSection = () => (
    <View style={styles.heroSection}>
      <View style={styles.heroBackground} />
      <View style={styles.heroContent}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <Logo size="small" />
            <Text style={styles.appName}>{strings.appName}</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={handleProfilePress}>
            <Text style={styles.profileButtonText}>👤</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.welcomeContent}>
          <Text style={styles.greeting}>{getTimeOfDayGreeting()},</Text>
          <Text style={styles.userName}>{user?.username || 'User'}! ✈️</Text>
          <Text style={styles.heroSubtitle}>
            {strings.home.heroSubtitle}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.sectionTitle}>{strings.home.quickActions}</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity style={styles.quickActionCard} onPress={handleChatPress}>
          <View style={styles.quickActionIcon}>
            <Text style={styles.quickActionEmoji}>🤖</Text>
          </View>
          <Text style={styles.quickActionTitle}>{strings.home.aiChat}</Text>
          <Text style={styles.quickActionSubtitle}>{strings.home.startChatting}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionCard} onPress={handleSessionsPress}>
          <View style={styles.quickActionIcon}>
            <Text style={styles.quickActionEmoji}>💬</Text>
          </View>
          <Text style={styles.quickActionTitle}>{strings.home.sessions}</Text>
          <Text style={styles.quickActionSubtitle}>{strings.home.viewHistory}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionCard} onPress={handleProfilePress}>
          <View style={styles.quickActionIcon}>
            <Text style={styles.quickActionEmoji}>⚙️</Text>
          </View>
          <Text style={styles.quickActionTitle}>{strings.home.settings}</Text>
          <Text style={styles.quickActionSubtitle}>{strings.home.manageAccount}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderMainActions = () => (
    <View style={styles.mainActionsContainer}>
      <TouchableOpacity style={styles.mainActionCard} onPress={handleChatPress}>
        <View style={styles.mainActionHeader}>
          <View style={styles.mainActionIconContainer}>
            <Text style={styles.mainActionEmoji}>🚀</Text>
          </View>
          <View style={styles.mainActionTextContainer}>
            <Text style={styles.mainActionTitle}>{strings.home.startNewChat}</Text>
            <Text style={styles.mainActionDescription}>
              {strings.home.startNewChatDescription}
            </Text>
          </View>
        </View>
        <View style={styles.mainActionFooter}>
          <Text style={styles.mainActionButtonText}>{strings.home.beginConversation}</Text>
          <Text style={styles.mainActionArrow}>→</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.mainActionCard} onPress={handleSessionsPress}>
        <View style={styles.mainActionHeader}>
          <View style={styles.mainActionIconContainer}>
            <Text style={styles.mainActionEmoji}>📚</Text>
          </View>
          <View style={styles.mainActionTextContainer}>
            <Text style={styles.mainActionTitle}>{strings.home.chatHistory}</Text>
            <Text style={styles.mainActionDescription}>
              {strings.home.chatHistoryDescription}
            </Text>
          </View>
        </View>
        <View style={styles.mainActionFooter}>
          <Text style={styles.mainActionButtonText}>{strings.home.viewSessions}</Text>
          <Text style={styles.mainActionArrow}>→</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const getTimeOfDayGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return strings.home.greeting.morning;
    if (hour < 17) return strings.home.greeting.afternoon;
    return strings.home.greeting.evening;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar 
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#1C96C5" : "#CFECF7"}
        translucent={false}
      />
      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {renderHeroSection()}
        {renderMainActions()}
        {renderQuickActions()}
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    paddingBottom: getResponsivePadding(32),
  },
  
  // Hero Section
  heroSection: {
    position: 'relative',
    marginBottom: getResponsiveMargin(24),
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
    backgroundColor: theme.colors.primary[500],
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroContent: {
    paddingHorizontal: getResponsivePadding(20),
    paddingTop: getResponsivePadding(20),
    paddingBottom: getResponsivePadding(40),
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: getResponsiveMargin(24),
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    fontSize: getResponsiveFontSize(20),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.inverse,
    marginLeft: getResponsiveMargin(8),
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  profileButtonText: {
    fontSize: getResponsiveFontSize(20),
    color: theme.colors.text.inverse,
  },
  welcomeContent: {
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: getResponsiveFontSize(16),
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: getResponsiveMargin(4),
  },
  userName: {
    fontSize: getResponsiveFontSize(32),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.inverse,
    marginBottom: getResponsiveMargin(12),
  },
  heroSubtitle: {
    fontSize: getResponsiveFontSize(16),
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: getResponsiveFontSize(24),
    maxWidth: '90%',
  },

  // Quick Actions
  quickActionsContainer: {
    paddingHorizontal: getResponsivePadding(20),
    marginBottom: getResponsiveMargin(24),
  },
  sectionTitle: {
    fontSize: getResponsiveFontSize(20),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(16),
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (screenWidth - 60) / 2,
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.xl,
    padding: getResponsivePadding(20),
    marginBottom: getResponsiveMargin(12),
    alignItems: 'center',
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: getResponsiveMargin(12),
  },
  quickActionEmoji: {
    fontSize: getResponsiveFontSize(24),
  },
  quickActionTitle: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(4),
  },
  quickActionSubtitle: {
    fontSize: getResponsiveFontSize(12),
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },

  // Main Actions
  mainActionsContainer: {
    paddingHorizontal: getResponsivePadding(20),
    marginBottom: getResponsiveMargin(24),
  },
  mainActionCard: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.xl,
    padding: getResponsivePadding(20),
    marginBottom: getResponsiveMargin(16),
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  mainActionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: getResponsiveMargin(16),
  },
  mainActionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: getResponsiveMargin(16),
  },
  mainActionEmoji: {
    fontSize: getResponsiveFontSize(28),
  },
  mainActionTextContainer: {
    flex: 1,
  },
  mainActionTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(4),
  },
  mainActionDescription: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    lineHeight: getResponsiveFontSize(20),
  },
  mainActionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: getResponsivePadding(16),
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  mainActionButtonText: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.primary[600],
  },
  mainActionArrow: {
    fontSize: getResponsiveFontSize(20),
    color: theme.colors.primary[600],
    fontWeight: theme.typography.fontWeight.bold,
  },

  // Stats Section
  statsContainer: {
    paddingHorizontal: getResponsivePadding(20),
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    padding: getResponsivePadding(16),
    alignItems: 'center',
    marginHorizontal: getResponsiveMargin(4),
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  statNumber: {
    fontSize: getResponsiveFontSize(24),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary[600],
    marginBottom: getResponsiveMargin(4),
  },
  statLabel: {
    fontSize: getResponsiveFontSize(12),
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});

export default HomeScreen;
