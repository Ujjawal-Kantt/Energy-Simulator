import { motion } from 'framer-motion';
import { Sun, Wind, Droplets, Battery, Zap } from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';

export const EnergyControlPanel = () => {
  const { energyLevels, setEnergyLevel, autoBalance, toggleAutoBalance } =
    useSimulationStore();

  const energySources = [
    {
      id: 'solar',
      name: 'Solar',
      icon: Sun,
      color: 'text-solar',
      glowClass: 'glow-solar',
      value: energyLevels.solar,
    },
    {
      id: 'wind',
      name: 'Wind',
      icon: Wind,
      color: 'text-wind',
      glowClass: 'glow-wind',
      value: energyLevels.wind,
    },
    {
      id: 'hydro',
      name: 'Hydro',
      icon: Droplets,
      color: 'text-hydro',
      glowClass: 'glow-hydro',
      value: energyLevels.hydro,
    },
    {
      id: 'battery',
      name: 'Battery',
      icon: Battery,
      color: 'text-battery',
      glowClass: 'glow-battery',
      value: energyLevels.battery,
    },
  ];

  const tooltips = {
    solar: 'Solar output drops at night and during cloudy weather',
    wind: 'Wind generation increases during storms and high wind conditions',
    hydro: 'Hydro provides consistent output with slight weather variations',
    battery: 'Stores excess energy and releases during high demand',
  };

  return (
    <div className="bg-gray-900 bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full">
      <h2 className="text-2xl font-bold mb-6 text-cyan-400 flex items-center gap-2">
        <Zap className="w-6 h-6" />
        Energy Control Center
      </h2>

      <div className="space-y-6 mb-8">
        {energySources.map((source) => {
          const Icon = source.icon;
          const intensity = source.value / 100;

          return (
            <div key={source.id} className="group relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{
                      scale: [1, 1 + intensity * 0.2, 1],
                      rotate:
                        source.id === 'wind'
                          ? [0, 360]
                          : source.id === 'hydro'
                          ? [0, 10, -10, 0]
                          : 0,
                    }}
                    transition={{
                      duration: source.id === 'wind' ? 2 : 1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Icon className={`w-6 h-6 ${source.color}`} />
                  </motion.div>
                  <span className="font-semibold text-lg">{source.name}</span>
                </div>
                <span className={`text-xl font-bold ${source.color}`}>
                  {source.value}%
                </span>
              </div>

              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={source.value}
                  onChange={(e) =>
                    setEnergyLevel(
                      source.id as keyof typeof energyLevels,
                      Number(e.target.value)
                    )
                  }
                  disabled={autoBalance}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, ${
                      source.id === 'solar'
                        ? '#FFA500'
                        : source.id === 'wind'
                        ? '#00BFFF'
                        : source.id === 'hydro'
                        ? '#00CED1'
                        : '#7FFF00'
                    } 0%, ${
                      source.id === 'solar'
                        ? '#FFA500'
                        : source.id === 'wind'
                        ? '#00BFFF'
                        : source.id === 'hydro'
                        ? '#00CED1'
                        : '#7FFF00'
                    } ${source.value}%, #374151 ${source.value}%, #374151 100%)`,
                  }}
                />

                <motion.div
                  className={`absolute -top-1 w-4 h-4 rounded-full ${source.glowClass}`}
                  style={{
                    left: `calc(${source.value}% - 8px)`,
                    backgroundColor:
                      source.id === 'solar'
                        ? '#FFA500'
                        : source.id === 'wind'
                        ? '#00BFFF'
                        : source.id === 'hydro'
                        ? '#00CED1'
                        : '#7FFF00',
                  }}
                  animate={{
                    boxShadow: [
                      `0 0 10px ${
                        source.id === 'solar'
                          ? '#FFA500'
                          : source.id === 'wind'
                          ? '#00BFFF'
                          : source.id === 'hydro'
                          ? '#00CED1'
                          : '#7FFF00'
                      }`,
                      `0 0 20px ${
                        source.id === 'solar'
                          ? '#FFA500'
                          : source.id === 'wind'
                          ? '#00BFFF'
                          : source.id === 'hydro'
                          ? '#00CED1'
                          : '#7FFF00'
                      }`,
                    ],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                />
              </div>

              <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-10">
                <div className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-300 whitespace-nowrap">
                  {tooltips[source.id as keyof typeof tooltips]}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-700 pt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: autoBalance ? 360 : 0 }}
              transition={{ duration: 2, repeat: autoBalance ? Infinity : 0 }}
            >
              <Zap className="w-5 h-5 text-purple-400" />
            </motion.div>
            <span className="font-semibold">AI Auto Balance</span>
          </div>
          <button
            onClick={toggleAutoBalance}
            className={`relative w-14 h-7 rounded-full transition-all ${
              autoBalance ? 'bg-green-500' : 'bg-gray-600'
            }`}
          >
            <motion.div
              className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full"
              animate={{ x: autoBalance ? 28 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
        </div>
        <p className="text-sm text-gray-400">
          {autoBalance
            ? 'System automatically adjusting for optimal renewable use'
            : 'Manual control enabled - adjust sliders to balance grid'}
        </p>
      </div>

      {autoBalance && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-purple-900 bg-opacity-30 border border-purple-500 rounded-lg"
        >
          <p className="text-sm text-purple-300">
            AI is optimizing energy distribution based on current demand and weather
            conditions
          </p>
        </motion.div>
      )}
    </div>
  );
};
