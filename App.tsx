import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useAppStore } from './src/store/useAppStore';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Create a client for React Query
const queryClient = new QueryClient();

export default function App() {
  const isDarkMode = useAppStore(state => state.isDarkMode);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <RootNavigator />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
