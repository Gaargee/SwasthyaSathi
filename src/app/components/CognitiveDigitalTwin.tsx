import { useState } from "react";
import { motion } from "motion/react";
import { User, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Slider } from "./ui/slider";

interface MetricChange {
  name: string;
  baseline: number;
  current: number;
  trend: "up" | "down" | "stable";
}

const metrics: MetricChange[] = [
  { name: "Speech Fluency", baseline: 85, current: 87, trend: "up" },
  { name: "Typing Speed", baseline: 68, current: 70, trend: "up" },
  { name: "Memory Recall", baseline: 82, current: 82, trend: "stable" },
  { name: "Response Time", baseline: 450, current: 465, trend: "down" },
  { name: "Attention Span", baseline: 78, current: 81, trend: "up" },
];

export function CognitiveDigitalTwin() {
  const [monthValue, setMonthValue] = useState([3]);
  const month = monthValue[0];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-[24px] p-8 border border-primary/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[12px] flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Cognitive Digital Twin</h3>
          <p className="text-sm text-muted-foreground">AI-powered behavioral model comparison</p>
        </div>
      </div>

      {/* Timeline Slider */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Timeline</span>
          <span className="text-sm font-semibold text-primary">Month {month}</span>
        </div>
        <Slider
          value={monthValue}
          onValueChange={setMonthValue}
          min={1}
          max={6}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between mt-2">
          <span className="text-xs text-muted-foreground">Month 1</span>
          <span className="text-xs text-muted-foreground">Month 6</span>
        </div>
      </div>

      {/* Twin Visualization */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Baseline Avatar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur rounded-[20px] p-6 border border-border/50"
        >
          <div className="text-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary to-[#C5CDFF] rounded-full mx-auto mb-3 flex items-center justify-center">
              <User className="w-10 h-10 text-primary" />
            </div>
            <h4 className="font-semibold text-foreground">Baseline Model</h4>
            <p className="text-xs text-muted-foreground">Your cognitive signature</p>
          </div>
          <div className="space-y-2">
            {metrics.slice(0, 3).map((metric, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-muted-foreground">{metric.name}</span>
                <span className="font-medium">{metric.baseline}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Current Avatar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur rounded-[20px] p-6 border border-primary/30 relative overflow-hidden"
        >
          {/* Animated overlay effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"
            animate={{
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <div className="relative z-10">
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-full mx-auto mb-3 flex items-center justify-center relative">
                <User className="w-10 h-10 text-white" />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              </div>
              <h4 className="font-semibold text-foreground">Current State</h4>
              <p className="text-xs text-muted-foreground">Real-time behavioral data</p>
            </div>
            <div className="space-y-2">
              {metrics.slice(0, 3).map((metric, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{metric.name}</span>
                  <span className="font-medium">{metric.current}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Deviation Lines */}
      <div className="bg-white/80 backdrop-blur rounded-[16px] p-6 border border-border/50">
        <h4 className="font-semibold mb-4 text-sm">Behavioral Deviation Analysis</h4>
        <div className="space-y-3">
          {metrics.map((metric, idx) => {
            const deviation = ((metric.current - metric.baseline) / metric.baseline) * 100;
            const isPositive = metric.name !== "Response Time" ? deviation > 0 : deviation < 0;
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground">{metric.name}</span>
                    <div className="flex items-center gap-2">
                      {metric.trend === "up" ? (
                        <TrendingUp className={`w-3 h-3 ${isPositive ? 'text-green-500' : 'text-red-500'}`} />
                      ) : metric.trend === "down" ? (
                        <TrendingDown className={`w-3 h-3 ${isPositive ? 'text-green-500' : 'text-red-500'}`} />
                      ) : (
                        <Minus className="w-3 h-3 text-blue-500" />
                      )}
                      <span className={`text-xs font-semibold ${
                        isPositive ? 'text-green-600' : metric.trend === 'stable' ? 'text-blue-600' : 'text-red-600'
                      }`}>
                        {deviation > 0 ? '+' : ''}{deviation.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${
                        isPositive ? 'bg-green-500' : metric.trend === 'stable' ? 'bg-blue-500' : 'bg-red-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.abs(deviation) * 10}%` }}
                      transition={{ delay: idx * 0.1 + 0.2, duration: 0.6 }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-primary/5 rounded-[12px] border border-primary/20">
        <p className="text-sm text-foreground text-center">
          <span className="font-semibold">Overall Assessment:</span> Your cognitive patterns show{" "}
          <span className="text-primary font-semibold">stable to improving</span> trends across all key metrics.
        </p>
      </div>
    </div>
  );
}
