// src/api/weatherApi.ts
import { WeatherData, Location } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchWeather = async (location: Location): Promise<WeatherData> => {
  await delay(1000); // 1s simulation

  // Return mock deterministic data based on location
  const baseTemp = location.latitude > 40 ? 15 : 28;
  
  return {
    current: {
      temp: baseTemp,
      condition: 'Sunny',
      description: 'Clear sky',
      iconUrl: 'https://cdnweather.com/icon/sunny.png', // We'll map this locally or just use a generic representation
      humidity: 45,
      windSpeed: 12,
    },
    forecast: [
      { date: new Date().toISOString(), tempMin: baseTemp - 5, tempMax: baseTemp + 5, condition: 'Sunny', iconUrl: '' },
      { date: new Date(Date.now() + 86400000).toISOString(), tempMin: baseTemp - 4, tempMax: baseTemp + 6, condition: 'Cloudy', iconUrl: '' },
      { date: new Date(Date.now() + 86400000 * 2).toISOString(), tempMin: baseTemp - 2, tempMax: baseTemp + 4, condition: 'Rain', iconUrl: '' },
    ]
  };
};

export const searchLocations = async (query: string): Promise<Location[]> => {
  await delay(500);

  if (!query) return [];

  // Mock search results
  const mockDB: Location[] = [
    { id: 'london', name: 'London', country: 'UK', latitude: 51.5074, longitude: -0.1278 },
    { id: 'new-york', name: 'New York', country: 'USA', latitude: 40.7128, longitude: -74.0060 },
    { id: 'tokyo', name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
    { id: 'sydney', name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
    { id: 'paris', name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 },
  ];

  return mockDB.filter(l => l.name.toLowerCase().includes(query.toLowerCase()));
};
