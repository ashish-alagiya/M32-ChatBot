import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
  FlatList,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import {
  getResponsiveFontSize,
  getResponsivePadding,
  getResponsiveMargin,
} from '../../utils/responsive';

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

interface FlightListProps {
  flights: Flight[];
  onFlightSelect?: (flight: Flight) => void;
  redirectUrl?: string;
}

const FlightList: React.FC<FlightListProps> = ({
  flights,
  onFlightSelect,
  redirectUrl,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const formatPrice = (price: { amount: number; currency: string }) => {
    return `${price.currency} ${price.amount.toLocaleString()}`;
  };

  const formatTime = (time: string) => {
    return time.substring(0, 5);
  };
  const getStopsText = (stops: number) => {
    if (stops === 0) return 'Direct';
    if (stops === 1) return '1 Stop';
    return `${stops} Stops`;
  };

  const formatDuration = (duration: string) => {
    const minutes = parseInt(duration);
    if (isNaN(minutes)) return duration;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes}m`;
    } else if (remainingMinutes === 0) {
      return `${hours}h`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  };

  const handleFlightPress = async (flight: Flight) => {
    try {
      const urlToOpen = redirectUrl || flight.googleFlightsUrl;
      console.log('FlightList: Attempting to open URL:', urlToOpen);

      if (urlToOpen) {
        let url = urlToOpen;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
          url = `https://${url}`;
        }
        console.log('FlightList: Processed URL:', url);

        if (Platform.OS === 'android') {
          const openUrl = async (targetUrl: string) => {
            try {
              const canOpen = await Linking.canOpenURL(targetUrl);
              if (canOpen) {
                await Linking.openURL(targetUrl);
                return true;
              }
            } catch (error) {
              console.log('Failed to open URL:', targetUrl, error);
            }
            return false;
          };

          const urlVariants = [
            url,
            `intent://${url.replace(
              /^https?:\/\//,
              '',
            )}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(
              url,
            )};end`,
            `intent://${url.replace(
              /^https?:\/\//,
              '',
            )}#Intent;scheme=https;package=com.android.browser;S.browser_fallback_url=${encodeURIComponent(
              url,
            )};end`,
            url.replace(/^https?:\/\//, 'googlechrome://'),
            `intent://${url.replace(
              /^https?:\/\//,
              '',
            )}#Intent;scheme=https;S.browser_fallback_url=${encodeURIComponent(
              url,
            )};end`,
          ];

          let opened = false;
          for (const variant of urlVariants) {
            if (await openUrl(variant)) {
              opened = true;
              break;
            }
          }

          if (!opened) {
            try {
              await Linking.openURL(url);
            } catch (fallbackError) {
              throw new Error('Cannot open URL with any available browser');
            }
          }
        } else {
          const canOpen = await Linking.canOpenURL(url);
          if (canOpen) {
            await Linking.openURL(url);
          } else {
            throw new Error('Cannot open URL');
          }
        }
      } else {
        onFlightSelect?.(flight);
      }
    } catch (error) {
      console.error('Error opening flight URL:', error);
      Alert.alert(
        'Error',
        'Could not open the flight booking page. Please make sure you have a web browser installed.',
        [
          { text: 'OK' },
          {
            text: 'Try Again',
            onPress: () => {
              if (redirectUrl || flight.googleFlightsUrl) {
                handleFlightPress(flight);
              }
            },
          },
        ],
      );
    }
  };

  if (!flights || flights.length === 0) {
    return (
      <View style={styles.noFlightsContainer}>
        <Text style={styles.noFlightsText}>No flights found</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Flight }) => {
    const flight = item;
    return (
      <TouchableOpacity
        key={flight.id}
        style={styles.flightCard}
        onPress={() => handleFlightPress(flight)}
        activeOpacity={0.7}
      >
        <View style={styles.flightHeader}>
          <Text style={styles.airline}>{flight.airline}</Text>
          <Text style={styles.flightNumber}>{flight.flightNumber}</Text>
        </View>

        <View style={styles.routeContainer}>
          <View style={styles.airportInfo}>
            <Text style={styles.airportCode} numberOfLines={4}>
              {flight.departure.airport}
            </Text>
            <Text style={styles.cityName}>{flight.departure.city}</Text>
            <Text style={styles.time}>
              {formatTime(flight.departure.time)}
            </Text>
            <Text style={styles.date}>{flight.departure.date}</Text>
          </View>

          <View style={styles.flightInfo}>
            <Text style={styles.duration}>
              {formatDuration(flight.duration)}
            </Text>
            <View style={styles.flightLine} />
            <Text style={styles.stops}>{getStopsText(flight.stops)}</Text>
          </View>

          <View style={styles.airportInfo}>
            <Text style={styles.airportCode} numberOfLines={4}>
              {flight.arrival.airport}
            </Text>
            <Text style={styles.cityName}>{flight.arrival.city}</Text>
            <Text style={styles.time}>
              {formatTime(flight.arrival.time)}
            </Text>
            <Text style={styles.date}>{flight.arrival.date}</Text>
          </View>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatPrice(flight.price)}</Text>
          <Text style={styles.aircraft}>{flight.aircraft}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Flights</Text>
      <View style={{height: 310}}>
      <FlatList
        horizontal
        data={flights}
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
      />
      </View>
    </View>
  );
};

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      marginVertical: getResponsiveMargin(12),
    },
    title: {
      fontSize: getResponsiveFontSize(16),
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text.primary,
      marginBottom: getResponsiveMargin(12),
      paddingHorizontal: getResponsivePadding(4),
    },
    scrollContainer: {
      paddingHorizontal: getResponsivePadding(4),
    },
    flightCard: {
      backgroundColor: theme.colors.background.white,
      borderRadius: theme.borderRadius.lg,
      padding: getResponsivePadding(16),
      marginRight: getResponsiveMargin(12),
      width: 280,
      height: 310,
      ...theme.shadows.md,
      borderWidth: 1,
      borderColor: theme.colors.border.light,
    },
    flightHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: getResponsiveMargin(12),
    },
    airline: {
      fontSize: getResponsiveFontSize(14),
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text.primary,
    },
    flightNumber: {
      fontSize: getResponsiveFontSize(12),
      color: theme.colors.text.secondary,
    },
    routeContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: getResponsiveMargin(12),
    },
    airportInfo: {
      flex: 1,
      alignItems: 'center',
    },
    airportCode: {
      fontSize: getResponsiveFontSize(16),
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.primary[600],
    },
    cityName: {
      fontSize: getResponsiveFontSize(12),
      color: theme.colors.text.secondary,
      marginTop: getResponsiveMargin(2),
    },
    time: {
      fontSize: getResponsiveFontSize(14),
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text.primary,
      marginTop: getResponsiveMargin(4),
    },
    date: {
      fontSize: getResponsiveFontSize(10),
      color: theme.colors.text.secondary,
      marginTop: getResponsiveMargin(2),
    },
    flightInfo: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: getResponsivePadding(8),
    },
    duration: {
      fontSize: getResponsiveFontSize(12),
      color: theme.colors.text.secondary,
      marginBottom: getResponsiveMargin(4),
    },
    flightLine: {
      height: 1,
      backgroundColor: theme.colors.border.medium,
      width: '100%',
      marginVertical: getResponsiveMargin(4),
    },
    stops: {
      fontSize: getResponsiveFontSize(10),
      color: theme.colors.text.secondary,
    },
    priceContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: getResponsivePadding(8),
      borderTopWidth: 1,
      borderTopColor: theme.colors.border.light,
    },
    price: {
      fontSize: getResponsiveFontSize(16),
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.primary[600],
    },
    aircraft: {
      fontSize: getResponsiveFontSize(10),
      color: theme.colors.text.secondary,
    },
    noFlightsContainer: {
      padding: getResponsivePadding(20),
      alignItems: 'center',
    },
    noFlightsText: {
      fontSize: getResponsiveFontSize(14),
      color: theme.colors.text.secondary,
    },
    bookButtonContainer: {
      backgroundColor: theme.colors.primary[500],
      borderRadius: theme.borderRadius.md,
      paddingVertical: getResponsivePadding(8),
      paddingHorizontal: getResponsivePadding(12),
      marginBottom: 10,
      marginTop: getResponsiveMargin(8),
      alignItems: 'center',
    },
    bookButtonText: {
      color: theme.colors.text.inverse,
      fontSize: getResponsiveFontSize(12),
      fontWeight: theme.typography.fontWeight.semibold,
    },
  });

export default FlightList;
