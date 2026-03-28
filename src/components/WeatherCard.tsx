// src/components/WeatherCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { colors, spacing, typography } from '../theme/theme';
import { CurrentWeather, Location } from '../types';

interface WeatherCardProps {
  location: Location;
  weather: CurrentWeather;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ location, weather }) => {
  const isDarkMode = useAppStore(state => state.isDarkMode);
  const theme = isDarkMode ? colors.dark : colors.light;

  return (
    <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.locationName, { color: theme.text }]}>
        {location.name}, {location.country}
      </Text>
      
      <View style={styles.tempContainer}>
        <Text style={[styles.temperature, { color: theme.text }]}>
          {Math.round(weather.temp)}°
        </Text>
        <Text style={[styles.condition, { color: theme.textSecondary }]}>
          {weather.condition}
        </Text>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Humidity</Text>
          <Text style={[styles.detailValue, { color: theme.text }]}>{weather.humidity}%</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Wind</Text>
          <Text style={[styles.detailValue, { color: theme.text }]}>{weather.windSpeed} km/h</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    borderRadius: spacing.lg,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginVertical: spacing.md,
  },
  locationName: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  tempContainer: {
    marginVertical: spacing.md,
    alignItems: 'center',
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
  },
  condition: {
    ...typography.h3,
    marginTop: spacing.xs,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    ...typography.caption,
    marginBottom: 2,
  },
  detailValue: {
    ...typography.body1,
    fontWeight: '600',
  },
});
