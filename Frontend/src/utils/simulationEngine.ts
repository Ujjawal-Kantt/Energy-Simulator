import type { EnergyState, WeatherCondition } from '../store/simulationStore';

export const calculateEnergyOutput = (
  energyLevels: EnergyState,
  weather: WeatherCondition,
  isDayTime: boolean,
  currentTime: number
): {
  solar: number;
  wind: number;
  hydro: number;
  battery: number;
  total: number;
} => {
  let solar = energyLevels.solar;
  let wind = energyLevels.wind;
  let hydro = energyLevels.hydro;
  const battery = energyLevels.battery;

  const timeOfDay = currentTime % 24;
  const isNightTime = timeOfDay < 6 || timeOfDay > 20;

  if (isNightTime || !isDayTime) {
    solar = solar * 0.05;
  } else {
    const solarMultiplier = Math.sin(((timeOfDay - 6) / 14) * Math.PI);
    solar = solar * (0.5 + solarMultiplier * 0.5);
  }

  if (weather.type === 'cloudy') {
    solar *= 0.6;
  } else if (weather.type === 'rainy') {
    solar *= 0.3;
  } else if (weather.type === 'stormy') {
    solar *= 0.1;
  }

  if (weather.type === 'windy' || weather.type === 'stormy') {
    wind *= 1.3;
  } else if (weather.type === 'cloudy') {
    wind *= 1.1;
  }

  if (weather.type === 'rainy') {
    hydro *= 1.2;
  } else if (weather.type === 'stormy') {
    hydro *= 1.4;
  }

  const total = solar + wind + hydro + battery * 0.5;

  return {
    solar: Math.max(0, Math.min(100, solar)),
    wind: Math.max(0, Math.min(100, wind)),
    hydro: Math.max(0, Math.min(100, hydro)),
    battery: Math.max(0, Math.min(100, battery)),
    total: Math.max(0, Math.min(400, total)),
  };
};

export const calculateDemand = (currentTime: number): number => {
  const timeOfDay = currentTime % 24;

  const baseDemand = 180;

  if (timeOfDay >= 6 && timeOfDay < 9) {
    return baseDemand * 1.3;
  } else if (timeOfDay >= 9 && timeOfDay < 17) {
    return baseDemand * 1.1;
  } else if (timeOfDay >= 17 && timeOfDay < 22) {
    return baseDemand * 1.5;
  } else {
    return baseDemand * 0.7;
  }
};

export const calculateCO2Emissions = (
  renewableOutput: number,
  demand: number
): number => {
  const deficit = Math.max(0, demand - renewableOutput);

  const co2PerMW = 0.5;
  return deficit * co2PerMW;
};

export const calculateEfficiencyScore = (
  avgRenewablePercent: number
): { score: string; points: number } => {
  if (avgRenewablePercent >= 95) return { score: 'A+', points: 1000 };
  if (avgRenewablePercent >= 90) return { score: 'A', points: 950 };
  if (avgRenewablePercent >= 85) return { score: 'A-', points: 900 };
  if (avgRenewablePercent >= 80) return { score: 'B+', points: 850 };
  if (avgRenewablePercent >= 75) return { score: 'B', points: 800 };
  if (avgRenewablePercent >= 70) return { score: 'B-', points: 750 };
  if (avgRenewablePercent >= 65) return { score: 'C+', points: 700 };
  if (avgRenewablePercent >= 60) return { score: 'C', points: 650 };
  if (avgRenewablePercent >= 55) return { score: 'C-', points: 600 };
  if (avgRenewablePercent >= 50) return { score: 'D+', points: 550 };
  if (avgRenewablePercent >= 45) return { score: 'D', points: 500 };
  if (avgRenewablePercent >= 40) return { score: 'D-', points: 450 };
  return { score: 'F', points: 400 };
};

export const checkAchievements = (
  avgRenewablePercent: number,
  hoursFullyGreen: number,
  avgSolar: number,
  avgWind: number,
  totalSimulations: number
): string[] => {
  const achievements: string[] = [];

  if (avgRenewablePercent >= 90 && hoursFullyGreen >= 20) {
    achievements.push('Solar Dominator');
  }

  if (hoursFullyGreen >= 24) {
    achievements.push('Eco Hero');
  }

  if (avgSolar >= 80) {
    achievements.push('Sun Harvester');
  }

  if (avgWind >= 80) {
    achievements.push('Wind Master');
  }

  if (avgRenewablePercent >= 100) {
    achievements.push('Zero Emissions');
  }

  if (totalSimulations >= 10) {
    achievements.push('Veteran Simulator');
  }

  if (avgRenewablePercent >= 50 && avgRenewablePercent <= 55) {
    achievements.push('Perfect Balance');
  }

  return achievements;
};
