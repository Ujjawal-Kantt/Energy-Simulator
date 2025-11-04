import { motion } from 'framer-motion';
import { Cloud, CloudRain, Wind, Sun, CloudLightning, Thermometer } from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';

export const WeatherControl = () => {
  const { weather, setWeather } = useSimulationStore();

  const weatherTypes = [
    { type: 'sunny', icon: Sun, label: 'Sunny', color: 'text-yellow-400' },
    { type: 'cloudy', icon: Cloud, label: 'Cloudy', color: 'text-gray-400' },
    { type: 'windy', icon: Wind, label: 'Windy', color: 'text-cyan-400' },
    { type: 'rainy', icon: CloudRain, label: 'Rainy', color: 'text-blue-400' },
    { type: 'stormy', icon: CloudLightning, label: 'Stormy', color: 'text-purple-400' },
  ];

  return (
    <div className="bg-gray-900 bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 text-cyan-400 flex items-center gap-2">
        <Cloud className="w-5 h-5" />
        Weather Control
      </h3>

      <div className="grid grid-cols-5 gap-3 mb-6">
        {weatherTypes.map((w) => {
          const Icon = w.icon;
          const isActive = weather.type === w.type;

          return (
            <motion.button
              key={w.type}
              onClick={() =>
                setWeather({
                  ...weather,
                  type: w.type as any,
                })
              }
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                isActive
                  ? 'bg-gray-700 border-cyan-500'
                  : 'bg-gray-800 border-gray-600 hover:border-gray-500'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className={`w-6 h-6 ${isActive ? w.color : 'text-gray-400'}`} />
              <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                {w.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
              <Thermometer className="w-4 h-4" />
              Temperature: {weather.temperature}°C
            </label>
          </div>
          <input
            type="range"
            min="-10"
            max="40"
            value={weather.temperature}
            onChange={(e) =>
              setWeather({
                ...weather,
                temperature: Number(e.target.value),
              })
            }
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
              <Wind className="w-4 h-4" />
              Wind Speed: {weather.windSpeed} km/h
            </label>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={weather.windSpeed}
            onChange={(e) =>
              setWeather({
                ...weather,
                windSpeed: Number(e.target.value),
              })
            }
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              Cloud Cover: {weather.cloudCover}%
            </label>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={weather.cloudCover}
            onChange={(e) =>
              setWeather({
                ...weather,
                cloudCover: Number(e.target.value),
              })
            }
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-800 bg-opacity-50 rounded-lg text-sm text-gray-400">
        Weather conditions directly affect energy generation. Experiment with different
        settings to see how they impact your renewable energy production!
      </div>
    </div>
  );
};
