import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { StatusBar, StyleSheet, View, Text } from 'react-native';
import { store, persistor } from './src/store';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { useAuth } from './src/hooks/useAuth';
import RootStack from './src/navigation/RootStack';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoadingScreen = () => (
  <View style={styles.loadingContainer}>
    <View style={styles.logoContainer}>
      <Text style={styles.logoEmoji}>✈️</Text>
    </View>
    <Text style={styles.loadingText}>Loading...</Text>
  </View>
);

const AppContent = () => {
  const { loadAuth } = useAuth();
  const { isDarkMode, updateStatusBar } = useTheme();

  useEffect(() => {
    loadAuth();
  }, [loadAuth]);

  useEffect(() => {
    updateStatusBar();
  }, [isDarkMode, updateStatusBar]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#0F172A" : "#CFECF7"}
        translucent={false}
      />
      <RootStack />
    </SafeAreaView>
  );
};

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#CFECF7',
    padding: 20,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  logoEmoji: {
    fontSize: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
});

export default App;
