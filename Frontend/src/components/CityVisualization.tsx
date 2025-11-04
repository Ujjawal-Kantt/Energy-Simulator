import { motion } from 'framer-motion';
import { useSimulationStore } from '../store/simulationStore';
import { useEffect, useState } from 'react';

export const CityVisualization = () => {
  const { energyLevels, isDayTime, weather, currentTime } = useSimulationStore();
  const [totalRenewable, setTotalRenewable] = useState(0);
  const [demand] = useState(180);

  useEffect(() => {
    const total =
      (energyLevels.solar + energyLevels.wind + energyLevels.hydro) / 3;
    setTotalRenewable(total);
  }, [energyLevels]);

  const surplus = totalRenewable > 60;
  const deficit = totalRenewable < 40;

  const buildings = [
    { x: 100, y: 200, width: 60, height: 120 },
    { x: 180, y: 180, width: 70, height: 140 },
    { x: 270, y: 220, width: 55, height: 100 },
    { x: 350, y: 190, width: 65, height: 130 },
    { x: 440, y: 210, width: 60, height: 110 },
    { x: 520, y: 170, width: 75, height: 150 },
    { x: 620, y: 200, width: 60, height: 120 },
    { x: 700, y: 190, width: 70, height: 130 },
  ];

  const skyColor = isDayTime
    ? 'from-blue-400 via-cyan-300 to-yellow-200'
    : 'from-gray-900 via-blue-900 to-gray-800';

  return (
    <div className="relative w-full h-full bg-gray-900 rounded-xl overflow-hidden border border-gray-700">
      <motion.div
        className={`absolute inset-0 bg-gradient-to-b ${skyColor}`}
        animate={{
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {isDayTime && (
        <motion.div
          className="sun absolute w-20 h-20 rounded-full bg-yellow-400"
          animate={{
            top: `${10 + (currentTime / 24) * 40}%`,
            left: `${10 + (currentTime / 24) * 70}%`,
          }}
          transition={{ type: 'spring', stiffness: 50 }}
        />
      )}

      {!isDayTime && (
        <>
          <motion.div
            className="absolute w-16 h-16 rounded-full bg-gray-200"
            style={{ top: '15%', right: '20%' }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(255, 255, 255, 0.5)',
                '0 0 50px rgba(255, 255, 255, 0.8)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
          />
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${Math.random() * 50}%`,
                left: `${Math.random() * 100}%`,
                opacity: 0.6 + Math.random() * 0.4,
              }}
            />
          ))}
        </>
      )}

      {weather.type === 'rainy' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-8 bg-blue-300 opacity-60"
              style={{ left: `${Math.random() * 100}%` }}
              animate={{
                y: ['0vh', '100vh'],
              }}
              transition={{
                duration: 1 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {weather.type === 'cloudy' && (
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-gray-400 bg-opacity-40 rounded-full blur-xl"
              style={{
                width: `${100 + i * 30}px`,
                height: `${40 + i * 10}px`,
                top: `${10 + i * 12}%`,
              }}
              animate={{
                x: ['-100px', 'calc(100vw + 100px)'],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      <svg className="absolute bottom-0 w-full h-3/4" viewBox="0 0 800 400">
        <defs>
          <linearGradient id="ground" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="0" y="320" width="800" height="80" fill="url(#ground)" />

        <g>
          <motion.path
            d="M 50 350 Q 60 320 70 350"
            fill="none"
            stroke="#7FFF00"
            strokeWidth="2"
            className="energy-flow"
            opacity={surplus ? 1 : 0.3}
          />
          <circle cx="50" cy="350" r="8" fill="#7FFF00" opacity={surplus ? 1 : 0.3}>
            <animate
              attributeName="r"
              values="8;12;8"
              dur="1s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {buildings.map((building, i) => {
          const powerLevel = deficit ? 0.3 : surplus ? 1 : 0.7;

          return (
            <g key={i}>
              <motion.rect
                x={building.x}
                y={building.y}
                width={building.width}
                height={building.height}
                fill="#1e40af"
                stroke="#60a5fa"
                strokeWidth="2"
                filter="url(#glow)"
                animate={{
                  fill: deficit
                    ? '#1e293b'
                    : surplus
                    ? '#1e40af'
                    : '#334155',
                  opacity: [powerLevel, powerLevel * 0.8, powerLevel],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {[...Array(4)].map((_, row) =>
                [...Array(3)].map((_, col) => (
                  <motion.rect
                    key={`${row}-${col}`}
                    x={building.x + 10 + col * 15}
                    y={building.y + 20 + row * 25}
                    width="10"
                    height="15"
                    fill="#fbbf24"
                    animate={{
                      opacity: deficit
                        ? [0, 0.2, 0]
                        : [powerLevel, powerLevel * 0.6, powerLevel],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: (row + col) * 0.2,
                    }}
                  />
                ))
              )}
            </g>
          );
        })}

        <g transform="translate(650, 280)">
          <rect x="-15" y="0" width="30" height="40" fill="#6b7280" rx="2" />
          <motion.circle
            cx="0"
            cy="20"
            r="12"
            fill="none"
            stroke={deficit ? '#FF4500' : '#10b981'}
            strokeWidth="3"
            animate={{
              strokeOpacity: deficit ? [0.5, 1, 0.5] : 0.3,
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          {deficit && (
            <>
              <motion.path
                d="M -5 25 L 5 25"
                stroke="#FF4500"
                strokeWidth="2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <motion.path
                d="M -5 15 L 5 15"
                stroke="#FF4500"
                strokeWidth="2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
              />
              <motion.circle
                cx="0"
                cy="35"
                r="3"
                fill="#FF4500"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            </>
          )}
        </g>

        {[...Array(3)].map((_, i) => (
          <g key={i} transform={`translate(${200 + i * 150}, 270)`}>
            <line x1="0" y1="0" x2="0" y2="50" stroke="#94a3b8" strokeWidth="4" />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{
                duration: 2 - energyLevels.wind / 100,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformOrigin: 'center' }}
            >
              <ellipse
                cx="0"
                cy="0"
                rx="3"
                ry="30"
                fill="#e2e8f0"
                opacity={0.8}
              />
              <ellipse
                cx="0"
                cy="0"
                rx="3"
                ry="30"
                fill="#e2e8f0"
                transform="rotate(120)"
                opacity={0.8}
              />
              <ellipse
                cx="0"
                cy="0"
                rx="3"
                ry="30"
                fill="#e2e8f0"
                transform="rotate(240)"
                opacity={0.8}
              />
            </motion.g>
            <circle cx="0" cy="0" r="6" fill="#475569" />
          </g>
        ))}

        <g transform="translate(50, 300)">
          <rect
            x="0"
            y="0"
            width="80"
            height="50"
            fill="#1e40af"
            stroke="#3b82f6"
            strokeWidth="2"
          />
          {[...Array(3)].map((_, row) =>
            [...Array(4)].map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={5 + col * 18}
                y={5 + row * 14}
                width="15"
                height="10"
                fill="#fbbf24"
                opacity={isDayTime ? 0.8 : 0.2}
              />
            ))
          )}
          <motion.rect
            x="0"
            y="0"
            width="80"
            height="50"
            fill="#fbbf24"
            opacity={0}
            animate={{
              opacity: isDayTime ? [0, 0.3, 0] : 0,
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </g>
      </svg>

      <div className="absolute top-4 left-4 bg-black bg-opacity-60 backdrop-blur-sm px-4 py-2 rounded-lg">
        <div className="text-sm">
          <span className="text-gray-400">Status:</span>{' '}
          <span
            className={`font-bold ${
              surplus
                ? 'text-green-400'
                : deficit
                ? 'text-red-400'
                : 'text-yellow-400'
            }`}
          >
            {surplus ? 'Surplus' : deficit ? 'Deficit' : 'Balanced'}
          </span>
        </div>
        <div className="text-sm mt-1">
          <span className="text-gray-400">Demand:</span>{' '}
          <span className="font-bold text-white">{demand} MW</span>
        </div>
      </div>

      {deficit && (
        <motion.div
          className="absolute top-4 right-4 bg-red-900 bg-opacity-80 backdrop-blur-sm px-4 py-2 rounded-lg border border-red-500"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="text-sm font-bold text-red-200">
            Fossil Backup Active
          </div>
        </motion.div>
      )}
    </div>
  );
};
