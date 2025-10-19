import React from 'react';
import { Text, StyleSheet, Linking } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getResponsiveFontSize } from '../../utils/responsive';

interface MarkdownTextProps {
  children: string;
  style?: any;
}

export const MarkdownText: React.FC<MarkdownTextProps> = ({ children, style }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const parseMarkdown = (text: string): React.ReactNode[] => {
    if (!text) return [<Text key="empty" style={[styles.normal, style]}>{text}</Text>];

    const parts: React.ReactNode[] = [];
    let keyCounter = 0;

    const markdownRegex = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = markdownRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        const beforeText = text.substring(lastIndex, match.index);
        if (beforeText) {
          parts.push(
            <Text key={`text-${keyCounter++}`} style={[styles.normal, style]}>
              {beforeText}
            </Text>
          );
        }
      }

      if (match[2]) {
        parts.push(
          <Text key={`bold-${keyCounter++}`} style={[styles.bold, style]}>
            {match[2]}
          </Text>
        );
      }
      else if (match[3]) {
        parts.push(
          <Text key={`italic-${keyCounter++}`} style={[styles.italic, style]}>
            {match[3]}
          </Text>
        );
      }
      else if (match[4]) {
        parts.push(
          <Text key={`code-${keyCounter++}`} style={[styles.code, style]}>
            {match[4]}
          </Text>
        );
      }
      else if (match[5] && match[6]) {
        const url = match[6];
        const handleLinkPress = async () => {
          try {
            let formattedUrl = url;
            
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
              formattedUrl = `https://${url}`;
            }
            
            const canOpen = await Linking.canOpenURL(formattedUrl);
            
            if (canOpen) {
              await Linking.openURL(formattedUrl);
            } else {
              try {
                await Linking.openURL(formattedUrl);
              } catch (fallbackError) {
                console.error('Fallback failed:', fallbackError);
              }
            }
          } catch (error) {
            console.error('Error opening link:', error);
          }
        };

        parts.push(
          <Text
            key={`link-${keyCounter++}`}
            style={[styles.link, style]}
            onPress={handleLinkPress}
          >
            {match[5]} 🔗
          </Text>
        );
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      if (remainingText) {
        parts.push(
          <Text key={`text-${keyCounter++}`} style={[styles.normal, style]}>
            {remainingText}
          </Text>
        );
      }
    }

    return parts;
  };

  return <Text style={[styles.container, style]}>{parseMarkdown(children)}</Text>;
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flexWrap: 'wrap',
  },
  normal: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: getResponsiveFontSize(16),
    lineHeight: getResponsiveFontSize(22),
    color: theme.colors.text.primary,
  },
  bold: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: getResponsiveFontSize(16),
    lineHeight: getResponsiveFontSize(22),
    color: theme.colors.text.primary,
    fontWeight: theme.typography.fontWeight.bold,
  },
  italic: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: getResponsiveFontSize(16),
    lineHeight: getResponsiveFontSize(22),
    color: theme.colors.text.primary,
    fontStyle: 'italic',
  },
  code: {
    fontFamily: 'monospace',
    fontSize: getResponsiveFontSize(14),
    lineHeight: getResponsiveFontSize(20),
    backgroundColor: theme.colors.border.light,
    color: theme.colors.text.primary,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  link: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: getResponsiveFontSize(16),
    lineHeight: getResponsiveFontSize(22),
    color: theme.colors.primary[500],
    textDecorationLine: 'underline',
  },
});

export default MarkdownText;
