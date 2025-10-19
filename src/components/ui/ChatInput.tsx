import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Platform,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize, getResponsivePadding, getResponsiveMargin } from '../../utils/responsive';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  onFocus?: () => void;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  placeholder = "Type a message...",
  disabled = false,
  loading = false,
  onFocus,
}) => {
  const { theme } = useTheme();
  const [message, setMessage] = useState('');
  const inputRef = useRef<TextInput>(null);
  const styles = createStyles(theme);

  useEffect(() => {
    console.log('ChatInput: Props changed - disabled:', disabled, 'loading:', loading);
  }, [disabled, loading]);

  const handleSend = () => {
    if (message.trim() && !disabled && !loading) {
      onSendMessage(message.trim());
      setMessage('');
      Keyboard.dismiss();
    } else {
      console.log('ChatInput: Send blocked - message empty or disabled/loading');
    }
  };

  const handleKeyPress = (event: any) => {
    if (event.nativeEvent.key === 'Enter' && Platform.OS === 'web') {
      handleSend();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          ref={inputRef}
          style={styles.textInput}
          value={message}
          onChangeText={setMessage}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.text.tertiary}
          multiline
          maxLength={1000}
          editable={!disabled && !loading}
          onKeyPress={handleKeyPress}
          returnKeyType="send"
          onSubmitEditing={handleSend}
          onFocus={() => {
            onFocus?.();
          }}
          blurOnSubmit={false}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            (!message.trim() || disabled || loading) && styles.sendButtonDisabled
          ]}
          onPress={handleSend}
          disabled={!message.trim() || disabled || loading}
        >
          <View style={styles.sendIcon}>
            <Text style={[
              styles.sendIconText,
              (!message.trim() || disabled || loading) && styles.sendIconTextDisabled
            ]}>
              ➤
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(12),
    ...theme.shadows.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border.medium,
    paddingHorizontal: getResponsivePadding(16),
    paddingVertical: getResponsivePadding(8),
    minHeight: 48,
    maxHeight: 120,
  },
  textInput: {
    flex: 1,
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.primary,
    paddingVertical: getResponsivePadding(8),
    paddingHorizontal: getResponsivePadding(4),
    textAlignVertical: 'top',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: getResponsiveMargin(8),
    ...theme.shadows.md,
  },
  sendButtonDisabled: {
    backgroundColor: theme.colors.neutral[300],
    ...theme.shadows.sm,
  },
  sendIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIconText: {
    fontSize: getResponsiveFontSize(16),
    color: theme.colors.text.inverse,
    fontWeight: theme.typography.fontWeight.bold,
  },
  sendIconTextDisabled: {
    color: theme.colors.text.tertiary,
  },
});

export default ChatInput;
