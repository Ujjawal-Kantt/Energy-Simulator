import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, TrendingUp, Zap, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSimulationStore } from '../store/simulationStore';
import { calculateEfficiencyScore, checkAchievements } from '../utils/simulationEngine';
import { supabase } from '../lib/supabase';

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResultsModal = ({ isOpen, onClose }: ResultsModalProps) => {
  const { simulationData, energyLevels, weather, userId } = useSimulationStore();
  const [results, setResults] = useState({
    avgRenewablePercent: 0,
    hoursFullyGreen: 0,
    totalFossilUsed: 0,
    co2Emissions: 0,
    co2Saved: 0,
    efficiencyScore: 'F',
    efficiencyPoints: 0,
    avgSolar: 0,
    avgWind: 0,
    avgHydro: 0,
    achievements: [] as string[],
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen || simulationData.length === 0) return;

    const totalRenewable = simulationData.reduce((sum, d) => sum + d.renewable, 0);
    const totalDemand = simulationData.reduce((sum, d) => sum + d.demand, 0);
    const avgRenewablePercent = (totalRenewable / totalDemand) * 100;

    const hoursFullyGreen = simulationData.filter(
      (d) => d.renewable >= d.demand
    ).length;

    const totalFossilUsed = simulationData.reduce((sum, d) => sum + d.fossil, 0);
    const co2Emissions = simulationData.reduce((sum, d) => sum + d.co2, 0);

    const baselineCO2 = totalDemand * 0.5;
    const co2Saved = baselineCO2 - co2Emissions;

    const { score, points } = calculateEfficiencyScore(avgRenewablePercent);

    const avgSolar = energyLevels.solar;
    const avgWind = energyLevels.wind;
    const avgHydro = energyLevels.hydro;

    const achievements = checkAchievements(
      avgRenewablePercent,
      hoursFullyGreen,
      avgSolar,
      avgWind,
      1
    );

    setResults({
      avgRenewablePercent,
      hoursFullyGreen,
      totalFossilUsed,
      co2Emissions,
      co2Saved,
      efficiencyScore: score,
      efficiencyPoints: points,
      avgSolar,
      avgWind,
      avgHydro,
      achievements,
    });

    saveResults({
      avgRenewablePercent,
      hoursFullyGreen,
      totalFossilUsed,
      co2Emissions,
      co2Saved,
      efficiencyScore: score,
      efficiencyPoints: points,
      avgSolar,
      avgWind,
      avgHydro,
      achievements,
    });
  }, [isOpen, simulationData]);

  const saveResults = async (data: any) => {
    setSaving(true);
    try {
      const { error: simError } = await supabase.from('simulations').insert({
        user_id: userId,
        duration_hours: 24,
        avg_renewable_percent: data.avgRenewablePercent,
        total_fossil_used: data.totalFossilUsed,
        co2_emissions: data.co2Emissions,
        co2_saved: data.co2Saved,
        efficiency_score: data.efficiencyScore,
        efficiency_points: data.efficiencyPoints,
        avg_solar: data.avgSolar,
        avg_wind: data.avgWind,
        avg_hydro: data.avgHydro,
        hours_fully_green: data.hoursFullyGreen,
        weather_condition: weather.type,
      });

      if (simError) throw simError;

      const { data: existingEntry } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (existingEntry) {
        const updateData: any = {
          total_simulations: existingEntry.total_simulations + 1,
          updated_at: new Date().toISOString(),
        };

        if (data.efficiencyPoints > existingEntry.best_efficiency_score) {
          updateData.best_efficiency_score = data.efficiencyPoints;
        }

        if (data.avgRenewablePercent > existingEntry.best_renewable_percent) {
          updateData.best_renewable_percent = data.avgRenewablePercent;
        }

        const allAchievements = [
          ...new Set([...existingEntry.achievements, ...data.achievements]),
        ];
        updateData.achievements = allAchievements;

        await supabase
          .from('leaderboard')
          .update(updateData)
          .eq('user_id', userId);
      } else {
        await supabase.from('leaderboard').insert({
          user_id: userId,
          username: `Eco-${userId.slice(-6)}`,
          best_efficiency_score: data.efficiencyPoints,
          best_renewable_percent: data.avgRenewablePercent,
          total_simulations: 1,
          achievements: data.achievements,
        });
      }
    } catch (error) {
      console.error('Error saving results:', error);
    } finally {
      setSaving(false);
    }
  };

  const getScoreColor = (score: string) => {
    if (score.startsWith('A')) return 'text-green-400';
    if (score.startsWith('B')) return 'text-cyan-400';
    if (score.startsWith('C')) return 'text-yellow-400';
    if (score.startsWith('D')) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-gray-900 border-2 border-cyan-500 rounded-xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-4xl font-bold text-cyan-400 mb-2">
                  Simulation Complete!
                </h2>
                <p className="text-gray-400">Your city's performance analysis</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-8 text-center">
              <motion.div
                className="inline-block"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <div className={`text-8xl font-bold ${getScoreColor(results.efficiencyScore)} mb-2`}>
                  {results.efficiencyScore}
                </div>
                <div className="text-xl text-gray-400">
                  Efficiency Score: {results.efficiencyPoints} points
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <motion.div
                className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-green-500"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">Renewable Energy</span>
                </div>
                <div className="text-3xl font-bold text-green-400">
                  {results.avgRenewablePercent.toFixed(1)}%
                </div>
              </motion.div>

              <motion.div
                className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-cyan-500"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm text-gray-400">Hours Fully Green</span>
                </div>
                <div className="text-3xl font-bold text-cyan-400">
                  {results.hoursFullyGreen}/24
                </div>
              </motion.div>

              <motion.div
                className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-orange-500"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  <span className="text-sm text-gray-400">CO₂ Emissions</span>
                </div>
                <div className="text-2xl font-bold text-orange-400">
                  {results.co2Emissions.toFixed(1)} tons
                </div>
              </motion.div>

              <motion.div
                className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-green-500"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">CO₂ Saved</span>
                </div>
                <div className="text-2xl font-bold text-green-400">
                  {results.co2Saved.toFixed(1)} tons
                </div>
              </motion.div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3 text-gray-300">Energy Mix</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
                  <div className="text-sm text-gray-400 mb-1">☀️ Solar</div>
                  <div className="text-xl font-bold text-solar">
                    {results.avgSolar.toFixed(1)}%
                  </div>
                </div>
                <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
                  <div className="text-sm text-gray-400 mb-1">💨 Wind</div>
                  <div className="text-xl font-bold text-wind">
                    {results.avgWind.toFixed(1)}%
                  </div>
                </div>
                <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
                  <div className="text-sm text-gray-400 mb-1">💧 Hydro</div>
                  <div className="text-xl font-bold text-hydro">
                    {results.avgHydro.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>

            {results.achievements.length > 0 && (
              <motion.div
                className="bg-gradient-to-r from-purple-900 to-pink-900 bg-opacity-30 border border-purple-500 rounded-lg p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <h3 className="text-xl font-bold mb-3 text-purple-300 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Achievements Unlocked
                </h3>
                <div className="flex flex-wrap gap-2">
                  {results.achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement}
                      className="bg-purple-800 bg-opacity-50 px-3 py-2 rounded-full text-sm font-semibold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      🏆 {achievement}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 bg-cyan-500 rounded-lg font-bold hover:bg-cyan-600 transition-all"
              >
                Continue
              </button>
            </div>

            {saving && (
              <div className="mt-4 text-center text-sm text-gray-400">
                Saving results...
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
