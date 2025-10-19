import React, { createContext, useContext, ReactNode, useState, useMemo, useEffect } from 'react';
import { StatusBar, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getColors } from '../theme/colors';
import { createTheme, Theme } from '../theme';

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
  updateStatusBar: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Load theme preference on app start
  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('theme');
        if (savedTheme !== null) {
          setIsDarkMode(savedTheme === 'dark');
        }
      } catch (error) {
        console.error('Error loading theme preference:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadThemePreference();
  }, []);
  
  const updateStatusBar = () => {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(isDarkMode ? '#0F172A' : '#CFECF7', true);
    }
    StatusBar.setBarStyle(isDarkMode ? 'light-content' : 'dark-content', true);
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    try {
      await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const theme = useMemo(() => {
    const colors = getColors(isDarkMode);
    return createTheme(colors);
  }, [isDarkMode]);

  // Update status bar when theme changes
  useEffect(() => {
    if (!isLoading) {
      updateStatusBar();
    }
  }, [isDarkMode, isLoading]);
  
  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: isDarkMode,
        isDarkMode,
        toggleTheme,
        updateStatusBar,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
