import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Zap, CloudRain, TrendingUp, Battery } from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';
import { calculateEnergyOutput, calculateDemand, calculateCO2Emissions } from '../utils/simulationEngine';
import { useEffect, useState } from 'react';

export const MetricsPanel = () => {
  const { energyLevels, weather, isDayTime, currentTime, simulationData } = useSimulationStore();
  const [metrics, setMetrics] = useState({
    demand: 180,
    renewableOutput: 0,
    fossilBackup: 0,
    co2Emissions: 0,
  });

  useEffect(() => {
    const output = calculateEnergyOutput(energyLevels, weather, isDayTime, currentTime);
    const demand = calculateDemand(currentTime);
    const fossilBackup = Math.max(0, demand - output.total);
    const co2 = calculateCO2Emissions(output.total, demand);

    setMetrics({
      demand,
      renewableOutput: output.total,
      fossilBackup,
      co2Emissions: co2,
    });
  }, [energyLevels, weather, isDayTime, currentTime]);

  const CircularMeter = ({
    value,
    max,
    label,
    color,
    unit = 'MW'
  }: {
    value: number;
    max: number;
    label: string;
    color: string;
    unit?: string;
  }) => {
    const percentage = (value / max) * 100;
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24">
          <svg className="transform -rotate-90 w-24 h-24">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="#374151"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke={color}
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{
                filter: `drop-shadow(0 0 6px ${color})`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold">{Math.round(value)}</div>
              <div className="text-xs text-gray-400">{unit}</div>
            </div>
          </div>
        </div>
        <div className="mt-2 text-sm font-semibold text-gray-300">{label}</div>
      </div>
    );
  };

  const StatCard = ({
    icon: Icon,
    label,
    value,
    unit,
    color
  }: {
    icon: any;
    label: string;
    value: number;
    unit: string;
    color: string;
  }) => (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-sm border border-gray-700 rounded-lg p-4"
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold">{Math.round(value)}</span>
        <span className="text-sm text-gray-400">{unit}</span>
      </div>
    </motion.div>
  );

  return (
    <div className="bg-gray-900 bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-cyan-400 flex items-center gap-2">
        <TrendingUp className="w-6 h-6" />
        Real-Time Metrics
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          icon={Zap}
          label="Demand"
          value={metrics.demand}
          unit="MW"
          color="text-yellow-400"
        />
        <StatCard
          icon={Battery}
          label="Renewable"
          value={metrics.renewableOutput}
          unit="MW"
          color="text-green-400"
        />
        <StatCard
          icon={CloudRain}
          label="Fossil Backup"
          value={metrics.fossilBackup}
          unit="MW"
          color="text-red-400"
        />
        <StatCard
          icon={TrendingUp}
          label="CO₂ Emissions"
          value={metrics.co2Emissions}
          unit="t/h"
          color="text-orange-400"
        />
      </div>

      <div className="mb-6 pb-6 border-b border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Energy Sources</h3>
        <div className="grid grid-cols-4 gap-3">
          <CircularMeter
            value={energyLevels.solar}
            max={100}
            label="Solar"
            color="#FFA500"
            unit="%"
          />
          <CircularMeter
            value={energyLevels.wind}
            max={100}
            label="Wind"
            color="#00BFFF"
            unit="%"
          />
          <CircularMeter
            value={energyLevels.hydro}
            max={100}
            label="Hydro"
            color="#00CED1"
            unit="%"
          />
          <CircularMeter
            value={energyLevels.battery}
            max={100}
            label="Battery"
            color="#7FFF00"
            unit="%"
          />
        </div>
      </div>

      {simulationData.length > 0 && (
        <>
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-300">Energy vs Demand</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={simulationData.slice(-20)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="#fbbf24"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="renewable"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-300">CO₂ Emissions Trend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={simulationData.slice(-15)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar
                  dataKey="co2"
                  fill="#f97316"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-300">Battery Charge</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={simulationData.slice(-20)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: '#9ca3af' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="batteryCharge"
                  stroke="#7FFF00"
                  fill="#7FFF00"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};
