import { motion } from 'framer-motion';
import { Sun, Moon, Info, Play } from 'lucide-react';
import { useState } from 'react';
import { useSimulationStore } from '../store/simulationStore';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage = ({ onStart }: LandingPageProps) => {
  const [showAbout, setShowAbout] = useState(false);
  const { isDayTime, setDayTime } = useSimulationStore();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 transition-all duration-1000"
        animate={{
          background: isDayTime
            ? 'linear-gradient(to bottom, #1e3a8a 0%, #3b82f6 50%, #fbbf24 100%)'
            : 'linear-gradient(to bottom, #0f172a 0%, #1e293b 50%, #334155 100%)',
        }}
      />

      {isDayTime ? (
        <>
          <motion.div
            className="sun absolute w-32 h-32 rounded-full bg-yellow-400"
            animate={{
              top: ['80%', '10%'],
              left: ['10%', '80%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />

          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="cloud"
              style={{
                width: `${100 + i * 20}px`,
                height: `${40 + i * 10}px`,
                top: `${20 + i * 15}%`,
                animationDuration: `${20 + i * 5}s`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </>
      ) : (
        <>
          <motion.div
            className="absolute w-24 h-24 rounded-full bg-gray-200"
            style={{ top: '15%', right: '20%' }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(255, 255, 255, 0.5)',
                '0 0 50px rgba(255, 255, 255, 0.8)',
                '0 0 30px rgba(255, 255, 255, 0.5)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </>
      )}

      <div className="absolute bottom-0 w-full h-48 opacity-20">
        <svg viewBox="0 0 1200 200" className="w-full h-full">
          <motion.path
            d="M0,100 L50,80 L100,90 L150,70 L200,85 L250,75 L300,95 L350,80 L400,90 L450,85 L500,100 L550,95 L600,110 L650,100 L700,115 L750,105 L800,120 L850,110 L900,125 L950,115 L1000,130 L1050,120 L1100,135 L1150,125 L1200,140 L1200,200 L0,200 Z"
            fill={isDayTime ? '#1e40af' : '#334155'}
            animate={{
              d: [
                'M0,100 L50,80 L100,90 L150,70 L200,85 L250,75 L300,95 L350,80 L400,90 L450,85 L500,100 L550,95 L600,110 L650,100 L700,115 L750,105 L800,120 L850,110 L900,125 L950,115 L1000,130 L1050,120 L1100,135 L1150,125 L1200,140 L1200,200 L0,200 Z',
                'M0,110 L50,90 L100,100 L150,80 L200,95 L250,85 L300,105 L350,90 L400,100 L450,95 L500,110 L550,105 L600,120 L650,110 L700,125 L750,115 L800,130 L850,120 L900,135 L950,125 L1000,140 L1050,130 L1100,145 L1150,135 L1200,150 L1200,200 L0,200 Z',
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />

          {[...Array(8)].map((_, i) => (
            <g key={i} transform={`translate(${150 + i * 150}, 90)`}>
              <motion.rect
                x="-15"
                y="0"
                width="30"
                height="60"
                fill={isDayTime ? '#3b82f6' : '#475569'}
                rx="2"
                animate={{
                  fill: isDayTime
                    ? ['#3b82f6', '#60a5fa', '#3b82f6']
                    : ['#475569', '#64748b', '#475569'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
              <motion.rect
                x="-12"
                y="5"
                width="24"
                height="50"
                fill={isDayTime ? '#60a5fa' : '#64748b'}
                opacity="0.6"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            </g>
          ))}

          {[...Array(4)].map((_, i) => (
            <g key={`turbine-${i}`} transform={`translate(${100 + i * 300}, 50)`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="50"
                stroke={isDayTime ? '#94a3b8' : '#64748b'}
                strokeWidth="3"
              />
              <motion.g
                className="turbine-blade"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <ellipse cx="0" cy="0" rx="3" ry="25" fill="#e2e8f0" />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="3"
                  ry="25"
                  fill="#e2e8f0"
                  transform="rotate(120)"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="3"
                  ry="25"
                  fill="#e2e8f0"
                  transform="rotate(240)"
                />
              </motion.g>
              <circle cx="0" cy="0" r="5" fill="#475569" />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-glow text-green-400">
            Virtual Power Plant
          </h1>
          <h2 className="text-3xl md:text-5xl font-semibold text-cyan-300">
            Simulator
          </h2>
          <motion.p
            className="text-xl md:text-2xl mt-6 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Harness. Balance. Sustain.
          </motion.p>
          <motion.p
            className="text-lg md:text-xl mt-4 text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Optimize renewable sources. Power a sustainable city.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex gap-6 mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            onClick={onStart}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg font-bold text-xl hover:from-green-600 hover:to-cyan-600 transition-all glow-battery"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play className="w-6 h-6" />
            Start Simulation
          </motion.button>

          <motion.button
            onClick={() => setShowAbout(true)}
            className="flex items-center gap-3 px-8 py-4 bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg font-bold text-xl hover:bg-gray-700 transition-all border border-gray-600"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Info className="w-6 h-6" />
            About
          </motion.button>
        </motion.div>

        <motion.button
          onClick={() => setDayTime(!isDayTime)}
          className="flex items-center gap-3 px-6 py-3 bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-full font-semibold hover:bg-gray-700 transition-all border border-gray-600"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {isDayTime ? (
            <>
              <Moon className="w-5 h-5" />
              Night Mode
            </>
          ) : (
            <>
              <Sun className="w-5 h-5" />
              Day Mode
            </>
          )}
        </motion.button>
      </div>

      {showAbout && (
        <motion.div
          className="absolute inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowAbout(false)}
        >
          <motion.div
            className="bg-gray-900 border-2 border-cyan-500 rounded-xl p-8 max-w-2xl"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-bold mb-4 text-cyan-400">
              About Virtual Power Plant
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Welcome to the Virtual Power Plant Simulator, an interactive experience
              that lets you manage renewable energy sources to power a sustainable city.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Balance solar, wind, and hydro power while managing battery storage to
              meet city demand. Your goal is to minimize fossil fuel usage and reduce
              CO₂ emissions while keeping the lights on.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Watch as weather conditions affect energy production, optimize your
              strategy, and compete on the global leaderboard for the most efficient
              clean energy city.
            </p>
            <button
              onClick={() => setShowAbout(false)}
              className="px-6 py-3 bg-cyan-500 rounded-lg font-bold hover:bg-cyan-600 transition-all"
            >
              Got it!
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
