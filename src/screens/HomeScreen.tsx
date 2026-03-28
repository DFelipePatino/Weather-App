import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppStore } from '../store/useAppStore';
import { useWeatherQuery } from '../api/queries';
import { WeatherCard } from '../components/WeatherCard';
import { colors, spacing, typography } from '../theme/theme';
import { RootStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const isDarkMode = useAppStore(state => state.isDarkMode);
  const toggleTheme = useAppStore(state => state.toggleTheme);
  const selectedLocation = useAppStore(state => state.selectedLocation);
  
  const theme = isDarkMode ? colors.dark : colors.light;

  const { data, isLoading, error, refetch, isRefetching } = useWeatherQuery(selectedLocation);

  if (!selectedLocation) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.message, { color: theme.textSecondary }]}>No location selected</Text>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Search')}
        >
          <Text style={styles.buttonText}>Search Location</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.background }]}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={theme.primary} />}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Weather</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Text style={{ fontSize: 24 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Search')} style={styles.iconButton}>
            <Text style={{ fontSize: 24 }}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={[styles.message, { color: theme.error }]}>Failed to load weather data</Text>
        </View>
      ) : data ? (
        <View style={styles.content}>
          <WeatherCard location={selectedLocation} weather={data.current} />
          
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Forecast</Text>
          {data.forecast.map((day, index) => (
            <View key={index} style={[styles.forecastRow, { borderBottomColor: theme.border }]}>
              <Text style={[styles.forecastDate, { color: theme.text }]}>
                {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </Text>
              <Text style={[styles.forecastCondition, { color: theme.textSecondary }]}>{day.condition}</Text>
              <Text style={[styles.forecastTemp, { color: theme.text }]}>
                {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
              </Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  headerActions: {
    flexDirection: 'row',
  },
  title: {
    ...typography.h1,
  },
  iconButton: {
    marginLeft: spacing.md,
  },
  content: {
    paddingHorizontal: spacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  message: {
    ...typography.body1,
    marginBottom: spacing.md,
  },
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    ...typography.body1,
    fontWeight: 'bold',
  },
  sectionTitle: {
    ...typography.h3,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  forecastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  forecastDate: {
    flex: 2,
    ...typography.body1,
  },
  forecastCondition: {
    flex: 1,
    ...typography.body2,
    textAlign: 'center',
  },
  forecastTemp: {
    flex: 1,
    ...typography.body1,
    fontWeight: 'bold',
    textAlign: 'right',
  },
});
