import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Clock } from "lucide-react";
import { useSimulationStore } from "../store/simulationStore";
import { useEffect } from "react";
import {
  calculateEnergyOutput,
  calculateDemand,
  calculateCO2Emissions,
} from "../utils/simulationEngine";

interface SimulationControlsProps {
  onSimulationComplete: () => void;
}

export const SimulationControls = ({
  onSimulationComplete,
}: SimulationControlsProps) => {
  const {
    currentTime,
    setCurrentTime,
    isPlaying,
    togglePlaying,
    resetSimulation,
    energyLevels,
    weather,
    isDayTime,
    setDayTime,
    addSimulationData,
    autoBalance,
    setEnergyLevel,
  } = useSimulationStore();

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime(currentTime + 0.5);

      const output = calculateEnergyOutput(
        energyLevels,
        weather,
        isDayTime,
        currentTime
      );
      const demand = calculateDemand(currentTime);
      const renewable = output.total;
      const fossil = Math.max(0, demand - renewable);
      const co2 = calculateCO2Emissions(renewable, demand);
      const batteryCharge = energyLevels.battery;

      addSimulationData({
        time: currentTime,
        demand,
        renewable,
        fossil,
        co2,
        batteryCharge,
      });

      const timeOfDay = currentTime % 24;
      setDayTime(timeOfDay >= 6 && timeOfDay <= 20);

      if (autoBalance) {
        const deficit = demand - renewable;
        if (deficit > 20) {
          if (isDayTime) {
            setEnergyLevel("solar", Math.min(100, energyLevels.solar + 5));
          }
          setEnergyLevel("wind", Math.min(100, energyLevels.wind + 5));
          setEnergyLevel("hydro", Math.min(100, energyLevels.hydro + 3));
        } else if (deficit < -30 && energyLevels.battery < 100) {
          setEnergyLevel("battery", Math.min(100, energyLevels.battery + 10));
        }
      }

      if (currentTime >= 24) {
        togglePlaying();
        onSimulationComplete();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentTime, energyLevels, weather, isDayTime, autoBalance]);

  const handleReset = () => {
    resetSimulation();
  };

  const timeOfDay = currentTime % 24;
  const hours = Math.floor(timeOfDay);
  const minutes = Math.floor((timeOfDay - hours) * 60);

  const energyBalance = (() => {
    const output = calculateEnergyOutput(
      energyLevels,
      weather,
      isDayTime,
      currentTime
    );
    const demand = calculateDemand(currentTime);
    const balance = output.total - demand;

    if (balance > 30) return "surplus";
    if (balance < -20) return "deficit";
    return "balanced";
  })();

  return (
    <div className="bg-gray-900 bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <Clock className="w-6 h-6" />
            Simulation Timeline
          </h2>
          <div className="text-3xl font-mono font-bold text-white">
            {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            onClick={togglePlaying}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
              isPlaying
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700 glow-battery"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                {currentTime === 0 ? "Run Simulation" : "Resume"}
              </>
            )}
          </motion.button>

          <motion.button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </motion.button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            type="range"
            min="0"
            max="24"
            step="0.1"
            value={currentTime}
            onChange={(e) => {
              if (!isPlaying) {
                setCurrentTime(Number(e.target.value));
              }
            }}
            disabled={isPlaying}
            className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                ${
                  energyBalance === "surplus"
                    ? "#10b981"
                    : energyBalance === "deficit"
                    ? "#ef4444"
                    : "#fbbf24"
                } 0%,
                ${
                  energyBalance === "surplus"
                    ? "#10b981"
                    : energyBalance === "deficit"
                    ? "#ef4444"
                    : "#fbbf24"
                } ${(currentTime / 24) * 100}%,
                #374151 ${(currentTime / 24) * 100}%,
                #374151 100%)`,
            }}
          />

          <motion.div
            className={`absolute -top-1 w-6 h-6 rounded-full ${
              energyBalance === "surplus"
                ? "glow-battery bg-green-500"
                : energyBalance === "deficit"
                ? "glow-fossil bg-red-500"
                : "bg-yellow-500"
            }`}
            style={{
              left: `calc(${(currentTime / 24) * 100}% - 12px)`,
            }}
            animate={{
              scale: isPlaying ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 1,
              repeat: isPlaying ? Infinity : 0,
            }}
          />
        </div>

        <div className="flex justify-between text-sm text-gray-400">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
            <div className="text-xs text-gray-400 mb-1">Progress</div>
            <div className="text-xl font-bold">
              {Math.round((currentTime / 24) * 100)}%
            </div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
            <div className="text-xs text-gray-400 mb-1">Status</div>
            <div
              className={`text-lg font-bold ${
                energyBalance === "surplus"
                  ? "text-green-400"
                  : energyBalance === "deficit"
                  ? "text-red-400"
                  : "text-yellow-400"
              }`}
            >
              {energyBalance === "surplus"
                ? "Surplus"
                : energyBalance === "deficit"
                ? "Deficit"
                : "Balanced"}
            </div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
            <div className="text-xs text-gray-400 mb-1">Time of Day</div>
            <div className="text-lg font-bold">
              {isDayTime ? "☀️ Day" : "🌙 Night"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
