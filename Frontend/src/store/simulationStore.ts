import { create } from 'zustand';

export interface EnergyState {
  solar: number;
  wind: number;
  hydro: number;
  battery: number;
}

export interface SimulationData {
  time: number;
  demand: number;
  renewable: number;
  fossil: number;
  co2: number;
  batteryCharge: number;
}

export interface WeatherCondition {
  type: 'sunny' | 'cloudy' | 'windy' | 'rainy' | 'stormy';
  cloudCover: number;
  windSpeed: number;
  temperature: number;
}

interface SimulationStore {
  energyLevels: EnergyState;
  autoBalance: boolean;
  currentTime: number;
  isPlaying: boolean;
  weather: WeatherCondition;
  simulationData: SimulationData[];
  isDayTime: boolean;
  userId: string;

  setEnergyLevel: (source: keyof EnergyState, value: number) => void;
  toggleAutoBalance: () => void;
  setCurrentTime: (time: number) => void;
  togglePlaying: () => void;
  setWeather: (weather: WeatherCondition) => void;
  addSimulationData: (data: SimulationData) => void;
  resetSimulation: () => void;
  setDayTime: (isDay: boolean) => void;
  generateUserId: () => void;
}

const generateSessionId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
};

export const useSimulationStore = create<SimulationStore>((set) => ({
  energyLevels: {
    solar: 70,
    wind: 60,
    hydro: 50,
    battery: 20,
  },
  autoBalance: false,
  currentTime: 12,
  isPlaying: false,
  weather: {
    type: 'sunny',
    cloudCover: 20,
    windSpeed: 15,
    temperature: 22,
  },
  simulationData: [],
  isDayTime: true,
  userId: generateSessionId(),

  setEnergyLevel: (source, value) =>
    set((state) => ({
      energyLevels: { ...state.energyLevels, [source]: value },
    })),

  toggleAutoBalance: () =>
    set((state) => ({ autoBalance: !state.autoBalance })),

  setCurrentTime: (time) =>
    set({ currentTime: time }),

  togglePlaying: () =>
    set((state) => ({ isPlaying: !state.isPlaying })),

  setWeather: (weather) =>
    set({ weather }),

  addSimulationData: (data) =>
    set((state) => ({
      simulationData: [...state.simulationData, data],
    })),

  resetSimulation: () =>
    set({
      currentTime: 0,
      isPlaying: false,
      simulationData: [],
      energyLevels: {
        solar: 70,
        wind: 60,
        hydro: 50,
        battery: 20,
      },
    }),

  setDayTime: (isDay) =>
    set({ isDayTime: isDay }),

  generateUserId: () =>
    set({ userId: generateSessionId() }),
}));
