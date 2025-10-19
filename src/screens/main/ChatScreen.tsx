import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  View, 
  Text,
  StyleSheet, 
  Platform,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Keyboard
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';
import { Logo, ChatInput, ChatMessage, TypingIndicator, BackButton } from '../../components/ui';
import { chatService } from '../../services/chatService';
import { sessionMessagesService } from '../../services/sessionMessagesService';
import { SafeAreaView } from 'react-native-safe-area-context';
import { strings } from '../../localization/strings';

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

interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: string;
  flights?: Flight[];
  url?: string;
}

interface ChatScreenProps {
  route?: {
    params?: {
      sessionId?: string;
    };
  };
}

const ChatScreen: React.FC<ChatScreenProps> = ({ route }) => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { user, tokens } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [sessionTitle, setSessionTitle] = useState<string>('');
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const styles = createStyles(theme);
  const loadSessionMessages = useCallback(async (targetSessionId: string) => {
    if (!tokens?.token) return;
    
    setIsLoadingMessages(true);
    try {
      const response = await sessionMessagesService.getSessionMessages(targetSessionId, tokens.token);
      
      if (response.success && response.data.messages) {
        const chatMessages = sessionMessagesService.transformToChatMessages(response.data.messages);
        setMessages(chatMessages);
        setSessionTitle(response.data.sessionTitle || 'Previous Chat');
      } else {
        const welcomeMessage: ChatMessage = {
          id: chatService.generateMessageId(),
          message: strings.chat.welcomeBackMessage,
          isUser: false,
          timestamp: chatService.formatTimestamp(),
        };
        setMessages([welcomeMessage]);
      }
    } catch (error) {
      console.error('Error loading session messages:', error);
      const welcomeMessage: ChatMessage = {
        id: chatService.generateMessageId(),
        message: strings.chat.welcomeBackError,
        isUser: false,
        timestamp: chatService.formatTimestamp(),
      };
      setMessages([welcomeMessage]);
    } finally {
      setIsLoadingMessages(false);
    }
  }, [tokens?.token]);

  useEffect(() => {
    const incomingSessionId = route?.params?.sessionId;
    
    if (incomingSessionId) {
      loadSessionMessages(incomingSessionId);
      setSessionId(incomingSessionId);
    } else {
      setSessionTitle('');
      const welcomeMessage: ChatMessage = {
        id: chatService.generateMessageId(),
        message: `Hello **${user?.username || 'User'}**! 👋 I'm your AI assistant. How can I help you today?\n\nI can help you with:\n• **Flight bookings** ✈️\n• \`General questions\` 💬`,
        isUser: false,
        timestamp: chatService.formatTimestamp(),
      };
      setMessages([welcomeMessage]);
    }
  }, [user, route?.params?.sessionId, loadSessionMessages]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', e =>
      setKeyboardHeight(e.endCoordinates.height),
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardHeight(0),
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    console.log('ChatScreen: Messages array changed, count:', messages.length);
    console.log('ChatScreen: Last message:', messages[messages.length - 1] ? {
      id: messages[messages.length - 1].id,
      message: messages[messages.length - 1].message.substring(0, 50) + '...',
      isUser: messages[messages.length - 1].isUser,
      hasFlights: !!messages[messages.length - 1].flights
    } : 'No messages');
    scrollToBottom();
  }, [messages, isTyping]);


  const handleSendMessage = async (message: string) => {
    if (!message.trim() || isLoading) {
      console.log('ChatScreen: Message send blocked - message:', message.trim(), 'isLoading:', isLoading);
      return;
    }

    console.log('ChatScreen: Starting to send message:', message.trim());
    const userMessage: ChatMessage = {
      id: chatService.generateMessageId(),
      message: message.trim(),
      isUser: true,
      timestamp: chatService.formatTimestamp(),
    };

    setMessages(prev => {
      const newMessages = [...prev, userMessage];
      console.log('ChatScreen: Adding user message, total messages:', newMessages.length);
      return newMessages;
    });
    setIsLoading(true);
    setIsTyping(true);
    
    console.log('ChatScreen: Set loading to true');
    scrollToBottom();
    Keyboard.dismiss();

    // Safety timeout to ensure loading state is reset
    const safetyTimeout = setTimeout(() => {
      console.log('ChatScreen: Safety timeout - resetting loading state');
      setIsLoading(false);
      setIsTyping(false);
    }, 30000); // 30 seconds timeout

    try {
      const token = tokens?.token || '';
      const result = await chatService.sendMessage(message, token, sessionId);
      
      console.log('ChatScreen: Received response:', result);
      
      if (result.sessionId && result.sessionId !== sessionId) {
        setSessionId(result.sessionId);
      }
      
      const aiMessage: ChatMessage = {
        id: chatService.generateMessageId(),
        message: result.response,
        isUser: false,
        timestamp: chatService.formatTimestamp(),
        flights: result.flights && Array.isArray(result.flights) && result.flights.length > 0 ? result.flights : undefined,
        url: result.redirectUrl,
      };

      setMessages(prev => {
        const newMessages = [...prev, aiMessage];
        console.log('ChatScreen: Adding AI message, total messages:', newMessages.length);
        return newMessages;
      });
      scrollToBottom();
    } catch (error) {
      console.error('Error sending message:', error);
      Alert.alert('Error', strings.chat.errorSendingMessage);
    } finally {
      console.log('ChatScreen: Setting loading to false');
      clearTimeout(safetyTimeout);
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleInputFocus = () => {
    scrollToBottom();
  };

  const handleFlightSelect = (flight: Flight) => {
    console.log('Flight selected:', flight);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} onPress={handleGoBack} />
          <Logo size="small" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>{strings.chat.aiAssistant}</Text>
            <Text style={styles.headerSubtitle}>
              {sessionTitle || user?.username || 'User'}
            </Text>
          </View>
        </View>
      </View>

        <ScrollView
          ref={scrollViewRef}
          style={styles.chatContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.chatContentContainer}
        >
            <KeyboardAvoidingView
              style={styles.keyboardAvoidingView}
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
          {isLoadingMessages ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>{strings.chat.loadingMessages}</Text>
            </View>
          ) : (
            <>
              {messages.map((msg, index) => {
                console.log(`ChatScreen: Rendering message ${index}:`, {
                  id: msg.id,
                  message: msg.message.substring(0, 50) + '...',
                  isUser: msg.isUser,
                  hasFlights: !!msg.flights,
                  flightsCount: msg.flights?.length || 0,
                  hasUrl: !!msg.url
                });
                return (
                  <ChatMessage
                    key={msg.id}
                    message={msg.message}
                    isUser={msg.isUser}
                    timestamp={msg.timestamp}
                    flights={msg.flights}
                    onFlightSelect={handleFlightSelect}
                    url={msg.url}
                  />
                );
              })}
              {isTyping && <TypingIndicator isVisible={isTyping} />}
            </>
          )}
          </KeyboardAvoidingView>
        </ScrollView>

        <View style={[styles.inputContainer, { paddingBottom: keyboardHeight || 20 }]}>
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={isLoading}
            loading={isLoading}
            placeholder={strings.chat.typeMessage}
            onFocus={handleInputFocus}
          />
        </View>
    </SafeAreaView>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    backgroundColor: theme.colors.background.white,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
    ...theme.shadows.sm,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: getResponsiveMargin(8),
  },
  headerText: {
    flex: 1,
    marginLeft: getResponsiveMargin(12),
  },
  headerTitle: {
    fontSize: getResponsiveFontSize(18),
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
  headerSubtitle: {
    fontSize: getResponsiveFontSize(14),
    color: theme.colors.text.secondary,
    marginTop: getResponsiveMargin(2),
  },
  chatContainer: {
    flex: 1,
  },
  chatContentContainer: {
    paddingHorizontal: getResponsivePadding(16),
    paddingTop: getResponsivePadding(16),
    paddingBottom: getResponsivePadding(16),
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  inputContainer: {
    paddingHorizontal: getResponsivePadding(16),
    paddingTop: getResponsivePadding(12),
    backgroundColor: theme.colors.background.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: getResponsivePadding(40),
  },
  loadingText: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});

export default ChatScreen;
