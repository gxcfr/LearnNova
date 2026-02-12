import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  Play, Pause, Volume2, Maximize, SkipBack, SkipForward,
  Check, X, Clock, BookOpen, ChevronRight,
} from "lucide-react";

const questions = [
  {
    time: "3:24",
    question: "What is the wave-particle duality?",
    options: [
      "Light behaves only as a wave",
      "Matter exhibits both wave and particle properties",
      "Particles cannot behave as waves",
      "Waves only exist in water",
    ],
    correct: 1,
  },
];

const outline = [
  { title: "Introduction", time: "0:00", active: true },
  { title: "Wave-Particle Duality", time: "2:15", active: false },
  { title: "Schrödinger's Equation", time: "5:30", active: false },
  { title: "Quantum Superposition", time: "8:45", active: false },
  { title: "Measurement Problem", time: "11:20", active: false },
  { title: "Summary & Quiz", time: "14:00", active: false },
];

const InteractivePlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [progress, setProgress] = useState(25);

  const handleAnswer = (idx: number) => {
    setSelectedAnswer(idx);
    setAnswered(true);
  };

  return (
    <DashboardLayout title="Interactive Player">
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Player */}
        <div className="lg:col-span-3 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-2 relative"
          >
            <div className="aspect-video bg-secondary/30 rounded-xl relative overflow-hidden">
              <div className="dot-pattern absolute inset-0 opacity-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 animate-glow-pulse">
                    <Play className="h-8 w-8 text-primary ml-1" />
                  </div>
                  <p className="text-sm text-muted-foreground">Introduction to Quantum Physics</p>
                </div>
              </div>

              {/* Question Overlay */}
              <AnimatePresence>
                {showQuestion && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-background/90 backdrop-blur-md flex items-center justify-center p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="glass p-6 max-w-lg w-full"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">Interactive Question</span>
                        <button onClick={() => { setShowQuestion(false); setAnswered(false); setSelectedAnswer(null); }}>
                          <X className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </div>
                      <h4 className="text-base font-semibold mb-4">{questions[0].question}</h4>
                      <div className="space-y-2">
                        {questions[0].options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => !answered && handleAnswer(idx)}
                            className={`w-full text-left p-3 rounded-xl text-sm transition-all border ${
                              answered && idx === questions[0].correct
                                ? "border-accent bg-accent/10 text-accent"
                                : answered && idx === selectedAnswer && idx !== questions[0].correct
                                ? "border-destructive bg-destructive/10 text-destructive"
                                : selectedAnswer === idx
                                ? "border-primary bg-primary/10"
                                : "border-border hover:border-primary/30 hover:bg-secondary/30"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {answered && idx === questions[0].correct && <Check className="h-4 w-4" />}
                              {answered && idx === selectedAnswer && idx !== questions[0].correct && <X className="h-4 w-4" />}
                              {opt}
                            </span>
                          </button>
                        ))}
                      </div>
                      {answered && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                          <p className={`text-sm mb-3 ${selectedAnswer === questions[0].correct ? "text-accent" : "text-destructive"}`}>
                            {selectedAnswer === questions[0].correct ? "✓ Correct! Great understanding." : "✗ Not quite. Review this concept."}
                          </p>
                          <Button size="sm" className="btn-glow" onClick={() => { setShowQuestion(false); setAnswered(false); setSelectedAnswer(null); }}>
                            Resume Video <ChevronRight className="h-4 w-4 ml-1" />
                          </Button>
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="p-3">
              {/* Timeline */}
              <div className="relative h-1.5 rounded-full bg-secondary mb-3 cursor-pointer group"
                onClick={() => setShowQuestion(true)}
              >
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${progress}%` }} />
                {/* Question marker */}
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background shadow-md"
                  style={{ left: "25%" }}
                  title="Interactive Question"
                />
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent/50 border-2 border-background"
                  style={{ left: "55%" }}
                />
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent/50 border-2 border-background"
                  style={{ left: "80%" }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><SkipBack className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg" onClick={() => setPlaying(!playing)}>
                    {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><SkipForward className="h-4 w-4" /></Button>
                  <span className="text-xs text-muted-foreground ml-2">3:24 / 15:30</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Volume2 className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Maximize className="h-4 w-4" /></Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar - Outline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-4"
        >
          <h3 className="text-sm font-semibold font-display mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" /> Lesson Outline
          </h3>
          <div className="space-y-1">
            {outline.map((item, i) => (
              <button
                key={i}
                className={`w-full text-left p-2.5 rounded-lg text-sm transition-colors flex items-center gap-3 ${
                  item.active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                }`}
              >
                <Clock className="h-3.5 w-3.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-xs font-medium">{item.title}</p>
                  <p className="text-[10px] opacity-70">{item.time}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default InteractivePlayer;
