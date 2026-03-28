export interface Location {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  temp: number;
  condition: string;
  description: string;
  iconUrl: string;
  humidity: number;
  windSpeed: number;
}

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
  iconUrl: string;
}

export interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastDay[];
}
