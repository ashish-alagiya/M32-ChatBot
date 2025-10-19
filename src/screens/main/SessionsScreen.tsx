import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import { SessionList, BackButton } from '../../components/ui';
import { sessionService, ChatSession } from '../../services/sessionService';
import { strings } from '../../localization/strings';

const SessionsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { tokens } = useAuth();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const styles = createStyles(theme);

  const loadSessions = useCallback(async () => {
    try {
      const token = tokens?.token || '';
      const response = await sessionService.getSessions(token);
      
      if (response.success && response.data.sessions) {
        // Sort sessions by updatedAt in descending order (newest first)
        const sortedSessions = response.data.sessions.sort((a, b) => 
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        setSessions(sortedSessions);
      } else {
        setSessions([]);
        if (response.message && response.message !== 'Failed to fetch sessions') {
          Alert.alert(strings.common.error, response.message);
        }
      }
    } catch (error) {
      console.error('Error loading sessions:', error);
      Alert.alert(strings.common.error, strings.sessions.errorLoadingSessions);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [tokens]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadSessions();
  }, [loadSessions]);

  const handleSessionSelect = (session: ChatSession) => {
    // Navigate to chat screen with the selected session
    (navigation as any).navigate('Chat', { sessionId: session.sessionId });
  };

  const handleNewSession = () => {
    // Navigate to chat screen for a new session
    navigation.navigate('Chat' as never);
  };

  const onPress = () => {
    navigation.goBack();
  };
console.log('sessions', sessions)
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <BackButton style={styles.backButton} onPress={onPress} />
        <Text style={styles.headerTitle}>{strings.sessions.title}</Text>
        <View style={styles.headerSpacer} />
      </View>
      <SessionList
        sessions={sessions}
        onSessionSelect={handleSessionSelect}
        onNewSession={handleNewSession}
        loading={loading}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </SafeAreaView>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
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
    fontSize: 18,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 60,
  },
});

export default SessionsScreen;
