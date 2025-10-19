import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import FlightList from './FlightList';
import MarkdownText from './MarkdownText';

interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  arrival: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  duration: string;
  price: {
    amount: number;
    currency: string;
  };
  stops: number;
  aircraft: string;
  googleFlightsUrl?: string;
}

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
  isLoading?: boolean;
  flights?: Flight[];
  onFlightSelect?: (flight: Flight) => void;
  url?: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isUser,
  timestamp,
  isLoading = false,
  flights,
  onFlightSelect,
  url,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme, isUser);
  
  console.log('ChatMessage: Rendering message:', {
    message: message.substring(0, 50) + '...',
    isUser,
    hasFlights: !!flights,
    flightsCount: flights?.length || 0,
    hasUrl: !!url
  });
  
  return (
    <View style={styles.container}>
      <View style={styles.messageContainer}>
        {isLoading ? (
          <Text style={styles.messageText}>AI is typing...</Text>
        ) : (
          <MarkdownText style={styles.messageText}>
            {message}
          </MarkdownText>
        )}
        {timestamp && (
          <Text style={styles.timestampText}>
            {timestamp}
          </Text>
        )}
      </View>
      {flights && flights.length > 0 ? (
        <FlightList 
          flights={flights} 
          onFlightSelect={onFlightSelect}
          redirectUrl={url}
        />
      ): null}
    </View>
  );
};

const createStyles = (theme: any, isUser: boolean) => StyleSheet.create({
  container: {
    marginVertical: getResponsiveMargin(4),
    alignItems: isUser ? 'flex-end' : 'flex-start',
  },
  messageContainer: {
    maxWidth: '80%',
    backgroundColor: isUser ? theme.colors.primary[500] : theme.colors.background.white,
    borderRadius: isUser ? theme.borderRadius.xl : theme.borderRadius.xl,
    borderTopLeftRadius: isUser ? theme.borderRadius.xl : 4,
    borderTopRightRadius: isUser ? 4 : theme.borderRadius.xl,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: isUser ? theme.colors.primary[300] : theme.colors.border.light,
  },
  messageText: {
    fontSize: getResponsiveFontSize(16),
    color: isUser ? theme.colors.text.inverse : theme.colors.text.primary,
    lineHeight: getResponsiveFontSize(22),
  },
  timestampText: {
    fontSize: getResponsiveFontSize(12),
    color: isUser ? theme.colors.primary[100] : theme.colors.text.tertiary,
    marginTop: getResponsiveMargin(4),
    textAlign: isUser ? 'right' : 'left',
  },
});

export default ChatMessage;
