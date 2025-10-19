import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import { ChatSession } from '../../services/sessionService';

interface SessionListProps {
  sessions: ChatSession[];
  onSessionSelect: (session: ChatSession) => void;
  onNewSession: () => void;
  loading?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

const SessionList: React.FC<SessionListProps> = ({
  sessions,
  onSessionSelect,
  onNewSession,
  loading = false,
  refreshing = false,
  onRefresh,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const renderSessionItem = ({ item }: { item: ChatSession }) => (
    <TouchableOpacity
      style={[styles.sessionItem, item.isActive && styles.activeSessionItem]}
      onPress={() => onSessionSelect(item)}
      activeOpacity={0.7}
    >
      <View style={styles.sessionHeader}>
        <Text style={styles.sessionTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.sessionTime}>
          {formatDate(item.updatedAt)}
        </Text>
      </View>
      
      {item.lastMessage && (
        <Text style={styles.lastMessage} numberOfLines={2}>
          {item.lastMessage.text}
        </Text>
      )}
      
      <View style={styles.sessionFooter}>
        <Text style={styles.messageCount}>
          {item.messageCount} message{item.messageCount !== 1 ? 's' : ''}
        </Text>
        {item.isActive && (
          <View style={styles.activeIndicator}>
            <Text style={styles.activeText}>Active</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>No Chat Sessions</Text>
      <Text style={styles.emptyDescription}>
        Start a new conversation with our AI assistant
      </Text>
      <TouchableOpacity style={styles.newSessionButton} onPress={onNewSession}>
        <Text style={styles.newSessionButtonText}>Start New Chat</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading && sessions.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary[500]} />
        <Text style={styles.loadingText}>Loading sessions...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat Sessions</Text>
        <TouchableOpacity style={styles.newChatButton} onPress={onNewSession}>
          <Text style={styles.newChatButtonText}>+ New Chat</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={sessions}
        renderItem={renderSessionItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={renderEmptyState}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    backgroundColor: theme.colors.background.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  headerTitle: {
    fontSize: getResponsiveFontSize(20),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
  newChatButton: {
    backgroundColor: theme.colors.primary[500],
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(8),
    borderRadius: theme.borderRadius.lg,
  },
  newChatButtonText: {
    fontSize: getResponsiveFontSize(14),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.inverse,
  },
  listContainer: {
    padding: getResponsivePadding(16),
  },
  sessionItem: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    padding: getResponsivePadding(16),
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  activeSessionItem: {
    borderColor: theme.colors.primary[300],
    borderWidth: 2,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: getResponsiveMargin(8),
  },
  sessionTitle: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    flex: 1,
    marginRight: getResponsiveMargin(8),
  },
  sessionTime: {
    fontSize: getResponsiveFontSize(12),
    color: theme.colors.text.secondary,
  },
  lastMessage: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    marginBottom: getResponsiveMargin(8),
    lineHeight: getResponsiveFontSize(20),
  },
  sessionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageCount: {
    fontSize: getResponsiveFontSize(12),
    color: theme.colors.text.tertiary,
  },
  activeIndicator: {
    backgroundColor: theme.colors.success[50],
    paddingHorizontal: getResponsivePadding(8),
    paddingVertical: getResponsivePadding(4),
    borderRadius: theme.borderRadius.sm,
  },
  activeText: {
    fontSize: getResponsiveFontSize(10),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.success[600],
  },
  separator: {
    height: getResponsiveMargin(12),
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: getResponsivePadding(60),
  },
  emptyTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: getResponsiveMargin(8),
  },
  emptyDescription: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: getResponsiveMargin(24),
    lineHeight: getResponsiveFontSize(20),
  },
  newSessionButton: {
    backgroundColor: theme.colors.primary[500],
    paddingHorizontal: getResponsivePadding(24),
    paddingVertical: getResponsivePadding(12),
    borderRadius: theme.borderRadius.lg,
  },
  newSessionButtonText: {
    fontSize: getResponsiveFontSize(16),
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.inverse,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: getResponsivePadding(60),
  },
  loadingText: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    marginTop: getResponsiveMargin(12),
  },
});

export default SessionList;
