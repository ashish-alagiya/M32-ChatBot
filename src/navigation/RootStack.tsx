import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';

import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';

import ChatScreen from '../screens/main/ChatScreen';
import HomeScreen from '../screens/main/HomeScreen';
import SessionsScreen from '../screens/main/SessionsScreen';
import SearchScreen from '../screens/main/SearchScreen';
import BookingsScreen from '../screens/main/BookingsScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

import LoadingScreen from '../components/LoadingScreen';

const Stack = createNativeStackNavigator();

const RootStack: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { theme } = useTheme();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
            headerShown:false,
          headerStyle: {
            backgroundColor: theme.colors.primary[500],
          },
          headerTintColor: theme.colors.text.inverse,
          headerTitleStyle: {
            fontWeight: theme.typography.fontWeight.semibold,
          },
        }}
      >
        {isAuthenticated ? (
          <>
            <Stack.Screen 
              name="Home" 
              component={HomeScreen}
              options={{ title: 'Home' }}
            />
            <Stack.Screen 
              name="Sessions" 
              component={SessionsScreen}
              options={{ title: 'Chat Sessions' }}
            />
            <Stack.Screen 
              name="Chat" 
              component={ChatScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Search" 
              component={SearchScreen}
              options={{ title: 'Search Flights' }}
            />
            <Stack.Screen 
              name="Bookings" 
              component={BookingsScreen}
              options={{ title: 'My Bookings' }}
            />
            <Stack.Screen 
              name="Profile" 
              component={ProfileScreen}
              options={{ title: 'Profile' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ 
                title: 'Login',
                headerShown: false,
              }}
            />
            <Stack.Screen 
              name="Signup" 
              component={SignupScreen}
              options={{ 
                title: 'Sign Up',
                headerShown: false,
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootStack;
