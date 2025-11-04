import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Settings } from 'lucide-react';
import { EnergyControlPanel } from './EnergyControlPanel';
import { CityVisualization } from './CityVisualization';
import { MetricsPanel } from './MetricsPanel';
import { SimulationControls } from './SimulationControls';
import { ResultsModal } from './ResultsModal';
import { WeatherControl } from './WeatherControl';
import { AIAdvisor } from './AIAdvisor';

interface DashboardProps {
  onShowLeaderboard: () => void;
}

export const Dashboard = ({ onShowLeaderboard }: DashboardProps) => {
  const [showResults, setShowResults] = useState(false);
  const [showWeather, setShowWeather] = useState(false);

  const handleSimulationComplete = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900 p-4">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400 mb-2">
              Virtual Power Plant Simulator
            </h1>
            <p className="text-gray-400">Harness. Balance. Sustain.</p>
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={() => setShowWeather(!showWeather)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold transition-all border border-gray-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings className="w-5 h-5" />
              Weather
            </motion.button>

            <motion.button
              onClick={onShowLeaderboard}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg font-bold transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trophy className="w-5 h-5" />
              Leaderboard
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 mb-4">
          <div className="col-span-3">
            <EnergyControlPanel />
          </div>

          <div className="col-span-6 space-y-4">
            <div className="h-[500px]">
              <CityVisualization />
            </div>
            <AIAdvisor />
          </div>

          <div className="col-span-3">
            <MetricsPanel />
          </div>
        </div>

        {showWeather && (
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <WeatherControl />
          </motion.div>
        )}

        <SimulationControls onSimulationComplete={handleSimulationComplete} />

        <ResultsModal
          isOpen={showResults}
          onClose={() => setShowResults(false)}
        />
      </div>
    </div>
  );
};
