import { motion } from 'framer-motion';
import { Trophy, Award, ArrowLeft, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, type LeaderboardEntry } from '../lib/supabase';

interface LeaderboardPageProps {
  onBack: () => void;
}

export const LeaderboardPage = ({ onBack }: LeaderboardPageProps) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'efficiency' | 'renewable'>('efficiency');

  useEffect(() => {
    fetchLeaderboard();
  }, [sortBy]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const orderColumn =
        sortBy === 'efficiency' ? 'best_efficiency_score' : 'best_renewable_percent';

      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order(orderColumn, { ascending: false })
        .limit(50);

      if (error) throw error;
      setLeaderboard(data || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <h1 className="text-5xl font-bold text-cyan-400 flex items-center gap-3">
              <Trophy className="w-12 h-12" />
              Global Leaderboard
            </h1>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSortBy('efficiency')}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              sortBy === 'efficiency'
                ? 'bg-cyan-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Sort by Efficiency
          </button>
          <button
            onClick={() => setSortBy('renewable')}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              sortBy === 'renewable'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Sort by Renewable %
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <motion.div
              className="inline-block w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <p className="mt-4 text-gray-400">Loading leaderboard...</p>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="bg-gray-800 bg-opacity-50 rounded-xl p-12 text-center">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl text-gray-400">
              No entries yet. Be the first to complete a simulation!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboard.map((entry, index) => {
              const rank = index + 1;
              const isTopThree = rank <= 3;

              return (
                <motion.div
                  key={entry.id}
                  className={`bg-gray-800 bg-opacity-70 backdrop-blur-sm border-2 rounded-xl p-6 transition-all hover:bg-opacity-90 ${
                    isTopThree
                      ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                      : 'border-gray-700'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-6">
                    <div className="flex items-center justify-center w-16">
                      {isTopThree ? (
                        <Trophy className={`w-12 h-12 ${getMedalColor(rank)}`} />
                      ) : (
                        <span className="text-3xl font-bold text-gray-500">#{rank}</span>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <User className="w-5 h-5 text-gray-400" />
                        <h3 className="text-xl font-bold">{entry.username}</h3>
                        {entry.achievements && entry.achievements.length > 0 && (
                          <div className="flex gap-1">
                            {entry.achievements.slice(0, 3).map((_, i) => (
                              <Award key={i} className="w-4 h-4 text-purple-400" />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <div className="text-sm text-gray-400 mb-1">
                            Efficiency Score
                          </div>
                          <div className="text-2xl font-bold text-cyan-400">
                            {entry.best_efficiency_score}
                          </div>
                        </div>

                        <div>
                          <div className="text-sm text-gray-400 mb-1">
                            Best Renewable %
                          </div>
                          <div className="text-2xl font-bold text-green-400">
                            {entry.best_renewable_percent.toFixed(1)}%
                          </div>
                        </div>

                        <div>
                          <div className="text-sm text-gray-400 mb-1">
                            Total Simulations
                          </div>
                          <div className="text-2xl font-bold text-purple-400">
                            {entry.total_simulations}
                          </div>
                        </div>
                      </div>

                      {entry.achievements && entry.achievements.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {entry.achievements.map((achievement, i) => (
                            <span
                              key={i}
                              className="text-xs bg-purple-900 bg-opacity-50 px-2 py-1 rounded-full text-purple-300"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
