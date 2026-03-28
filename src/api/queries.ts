// src/api/queries.ts
import { useQuery } from '@tanstack/react-query';
import { fetchWeather, searchLocations } from './weatherApi';
import { Location } from '../types';

export const useWeatherQuery = (location: Location | null) => {
  return useQuery({
    queryKey: ['weather', location?.id],
    queryFn: () => {
      if (!location) throw new Error("No location provided");
      return fetchWeather(location);
    },
    enabled: !!location,
  });
};

export const useSearchLocationsQuery = (query: string) => {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchLocations(query),
    enabled: query.length > 2,
  });
};
