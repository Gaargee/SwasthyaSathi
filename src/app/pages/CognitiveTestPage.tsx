import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Timer, CheckCircle, ArrowLeft, Sparkles, Trophy } from "lucide-react";
import { Button } from "../components/ui/button";

const colors = ["#4C5BFF", "#B8F2E6", "#E9EAFE", "#6B6AFF"];
const shapes = ["circle", "square", "triangle", "diamond"];

export function CognitiveTestPage() {
  const [testStarted, setTestStarted] = useState(false);
  const [testComplete, setTestComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [currentTarget, setCurrentTarget] = useState({ color: colors[0], shape: shapes[0] });
  const [options, setOptions] = useState<Array<{ color: string; shape: string }>>([]);

  useEffect(() => {
    if (testStarted && !testComplete) {
      generateNewTarget();
    }
  }, [testStarted]);

  useEffect(() => {
    if (testStarted && !testComplete && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setTestComplete(true);
    }
  }, [timeLeft, testStarted, testComplete]);

  const generateNewTarget = () => {
    const targetColor = colors[Math.floor(Math.random() * colors.length)];
    const targetShape = shapes[Math.floor(Math.random() * shapes.length)];
    setCurrentTarget({ color: targetColor, shape: targetShape });

    // Generate 3 wrong options + 1 correct
    const newOptions = [
      { color: targetColor, shape: targetShape },
      { color: colors[Math.floor(Math.random() * colors.length)], shape: shapes[Math.floor(Math.random() * shapes.length)] },
      { color: colors[Math.floor(Math.random() * colors.length)], shape: shapes[Math.floor(Math.random() * shapes.length)] },
      { color: colors[Math.floor(Math.random() * colors.length)], shape: shapes[Math.floor(Math.random() * shapes.length)] },
    ];
    setOptions(newOptions.sort(() => Math.random() - 0.5));
  };

  const handleAnswer = (color: string, shape: string) => {
    if (color === currentTarget.color && shape === currentTarget.shape) {
      setScore(score + 1);
    }
    generateNewTarget();
  };

  const renderShape = (shape: string, color: string, size: number) => {
    const shapeClass = `transition-transform hover:scale-110`;
    
    switch (shape) {
      case "circle":
        return (
          <div
            className={shapeClass}
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              borderRadius: "50%",
            }}
          />
        );
      case "square":
        return (
          <div
            className={shapeClass}
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              borderRadius: "8px",
            }}
          />
        );
      case "triangle":
        return (
          <div
            className={shapeClass}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}`,
            }}
          />
        );
      case "diamond":
        return (
          <div
            className={shapeClass}
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              transform: "rotate(45deg)",
              borderRadius: "8px",
            }}
          />
        );
      default:
        return null;
    }
  };

  if (testComplete) {
    const percentage = Math.round((score / 30) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary/20 via-white to-accent/10 flex items-center justify-center p-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <div className="bg-white rounded-[24px] p-12 border border-border shadow-2xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Trophy className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-4xl font-bold mb-4">Test Complete!</h2>
            <p className="text-muted-foreground mb-8">
              Great job! Here are your results.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-secondary/30 rounded-[20px] p-6">
                <div className="text-4xl font-bold text-primary mb-2">{score}</div>
                <div className="text-sm text-muted-foreground">Correct Answers</div>
              </div>
              <div className="bg-accent/30 rounded-[20px] p-6">
                <div className="text-4xl font-bold text-primary mb-2">{percentage}%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="bg-secondary/30 rounded-[20px] p-6">
                <div className="text-4xl font-bold text-primary mb-2">30s</div>
                <div className="text-sm text-muted-foreground">Duration</div>
              </div>
            </div>

            {/* Confetti effect simulation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, times: [0, 0.5, 1] }}
              className="absolute inset-0 pointer-events-none"
            >
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: colors[i % colors.length],
                    left: `${Math.random() * 100}%`,
                    top: "50%",
                  }}
                  animate={{
                    y: [-20, -200],
                    opacity: [1, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </motion.div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => {
                  setTestComplete(false);
                  setTestStarted(false);
                  setScore(0);
                  setTimeLeft(30);
                }}
                className="rounded-[12px] bg-primary hover:bg-primary/90"
              >
                Try Again
              </Button>
              <Link to="/dashboard">
                <Button variant="outline" className="rounded-[12px]">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary/20 via-white to-accent/10 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <Link to="/">
            <Button variant="ghost" className="mb-8 rounded-[12px]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-[24px] p-12 border border-border shadow-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[16px] flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Cognitive Reflex Test</h1>
                <p className="text-muted-foreground">Quick assessment of pattern recognition</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">How it works</h3>
                  <p className="text-sm text-muted-foreground">
                    You'll be shown a target shape and color. Select the matching option from the choices below as quickly as possible.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Timer className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Duration</h3>
                  <p className="text-sm text-muted-foreground">
                    30 seconds to answer as many questions as possible
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Purpose</h3>
                  <p className="text-sm text-muted-foreground">
                    Measures cognitive processing speed and visual pattern recognition
                  </p>
                </div>
              </div>
            </div>

            <Button
              onClick={() => setTestStarted(true)}
              className="w-full rounded-[16px] h-14 text-lg bg-gradient-to-r from-primary to-[#6B6AFF] hover:opacity-90"
            >
              Start Test
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/20 via-white to-accent/10 flex items-center justify-center p-8">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-3xl w-full"
      >
        {/* Timer */}
        <div className="mb-8 flex justify-center">
          <motion.div
            className="relative"
            animate={{ scale: timeLeft <= 5 ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.5, repeat: timeLeft <= 5 ? Infinity : 0 }}
          >
            <svg width="120" height="120" className="transform -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#E9EAFE"
                strokeWidth="8"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#4C5BFF"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54}
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: (1 - timeLeft / 30) * 2 * Math.PI * 54 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-primary">{timeLeft}</div>
              <div className="text-xs text-muted-foreground">seconds</div>
            </div>
          </motion.div>
        </div>

        {/* Target */}
        <motion.div
          key={`${currentTarget.color}-${currentTarget.shape}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[24px] p-12 border border-border shadow-xl mb-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Find this shape:</h2>
            <p className="text-muted-foreground">Score: {score}</p>
          </div>
          <div className="flex justify-center mb-8">
            {renderShape(currentTarget.shape, currentTarget.color, 100)}
          </div>
        </motion.div>

        {/* Options */}
        <div className="grid grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {options.map((option, idx) => (
              <motion.button
                key={`${option.color}-${option.shape}-${idx}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(option.color, option.shape)}
                className="bg-white rounded-[20px] p-8 border-2 border-border hover:border-primary transition-all shadow-md hover:shadow-xl flex items-center justify-center aspect-square"
              >
                {renderShape(option.shape, option.color, 80)}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
