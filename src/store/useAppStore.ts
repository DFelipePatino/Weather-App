import { create } from 'zustand';
import { Location } from '../types';

interface AppState {
  isDarkMode: boolean;
  toggleTheme: () => void;
  savedLocations: Location[];
  selectedLocation: Location | null;
  addLocation: (location: Location) => void;
  removeLocation: (id: string) => void;
  selectLocation: (location: Location) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isDarkMode: false, // Default to light mode (can be hydrated from storage later)
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  
  savedLocations: [
    {
      id: 'london-uk',
      name: 'London',
      country: 'UK',
      latitude: 51.5074,
      longitude: -0.1278,
    }
  ],
  selectedLocation: {
    id: 'london-uk',
    name: 'London',
    country: 'UK',
    latitude: 51.5074,
    longitude: -0.1278,
  },
  
  addLocation: (location) => 
    set((state) => ({ 
      savedLocations: state.savedLocations.find(l => l.id === location.id) 
        ? state.savedLocations 
        : [...state.savedLocations, location] 
    })),
    
  removeLocation: (id) => 
    set((state) => ({
      savedLocations: state.savedLocations.filter(l => l.id !== id),
      selectedLocation: state.selectedLocation?.id === id ? state.savedLocations.filter(l => l.id !== id)[0] || null : state.selectedLocation
    })),
    
  selectLocation: (location) => set({ selectedLocation: location }),
}));
