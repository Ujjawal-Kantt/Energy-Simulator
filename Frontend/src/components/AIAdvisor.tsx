import { motion, AnimatePresence } from 'framer-motion';
import { Brain, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';
import { calculateEnergyOutput, calculateDemand } from '../utils/simulationEngine';
import { useEffect, useState } from 'react';

export const AIAdvisor = () => {
  const { energyLevels, weather, isDayTime, currentTime, autoBalance } = useSimulationStore();
  const [advice, setAdvice] = useState<{ type: 'warning' | 'success' | 'info'; message: string } | null>(null);

  useEffect(() => {
    if (autoBalance) {
      setAdvice({
        type: 'info',
        message: 'AI Auto-Balance is active. System is optimizing energy distribution automatically.',
      });
      return;
    }

    const output = calculateEnergyOutput(energyLevels, weather, isDayTime, currentTime);
    const demand = calculateDemand(currentTime);
    const balance = output.total - demand;

    if (balance < -30) {
      const suggestions = [];
      if (!isDayTime && energyLevels.solar > 50) {
        suggestions.push('reduce solar (it\'s night time)');
      }
      if (energyLevels.wind < 70 && weather.type === 'windy') {
        suggestions.push('increase wind (favorable conditions)');
      }
      if (energyLevels.hydro < 60) {
        suggestions.push('increase hydro');
      }
      if (energyLevels.battery > 20) {
        suggestions.push('use battery reserves');
      }

      setAdvice({
        type: 'warning',
        message: `Energy deficit detected! Consider: ${suggestions.join(', ')}.`,
      });
    } else if (balance > 50) {
      const suggestions = [];
      if (energyLevels.battery < 80) {
        suggestions.push('charge battery with surplus energy');
      }
      if (energyLevels.solar > 80 && weather.type === 'cloudy') {
        suggestions.push('reduce solar (cloudy conditions)');
      }

      setAdvice({
        type: 'success',
        message: `Energy surplus! ${suggestions.length > 0 ? suggestions.join(', ') : 'Grid is well balanced'}.`,
      });
    } else {
      const tips = [];
      if (isDayTime && weather.type === 'sunny' && energyLevels.solar < 70) {
        tips.push('Solar output could be higher in these sunny conditions');
      }
      if (weather.type === 'windy' && energyLevels.wind < 80) {
        tips.push('Wind conditions are favorable - consider increasing wind generation');
      }
      if (weather.type === 'rainy' && energyLevels.hydro < 70) {
        tips.push('Rainfall increases hydro potential');
      }

      if (tips.length > 0) {
        setAdvice({
          type: 'info',
          message: tips[Math.floor(Math.random() * tips.length)],
        });
      } else {
        setAdvice({
          type: 'success',
          message: 'Grid is well balanced. Maintain current energy distribution.',
        });
      }
    }
  }, [energyLevels, weather, isDayTime, currentTime, autoBalance]);

  if (!advice) return null;

  const icons = {
    warning: AlertTriangle,
    success: CheckCircle,
    info: Lightbulb,
  };

  const colors = {
    warning: {
      bg: 'bg-red-900 bg-opacity-30 border-red-500',
      text: 'text-red-300',
      icon: 'text-red-400',
    },
    success: {
      bg: 'bg-green-900 bg-opacity-30 border-green-500',
      text: 'text-green-300',
      icon: 'text-green-400',
    },
    info: {
      bg: 'bg-blue-900 bg-opacity-30 border-blue-500',
      text: 'text-blue-300',
      icon: 'text-blue-400',
    },
  };

  const Icon = icons[advice.type];
  const colorScheme = colors[advice.type];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={advice.message}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`border rounded-lg p-4 ${colorScheme.bg}`}
      >
        <div className="flex items-start gap-3">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: advice.type === 'info' ? [0, 10, -10, 0] : 0,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Icon className={`w-5 h-5 ${colorScheme.icon} flex-shrink-0`} />
          </motion.div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Brain className={`w-4 h-4 ${colorScheme.icon}`} />
              <span className={`text-sm font-bold ${colorScheme.text}`}>
                AI Optimization Advisor
              </span>
            </div>
            <p className={`text-sm ${colorScheme.text}`}>{advice.message}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
