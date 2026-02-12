import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  Upload, FileText, Check, Brain, Mic, Video, MessageSquare,
  BarChart3, Play, RefreshCw, Edit3, Loader2, X,
} from "lucide-react";

const processingSteps = [
  { icon: FileText, label: "Analyzing content", duration: 2000 },
  { icon: Brain, label: "Generating teaching script", duration: 2500 },
  { icon: Mic, label: "Synthesizing instructor voice", duration: 3000 },
  { icon: Video, label: "Animating instructor", duration: 2500 },
  { icon: MessageSquare, label: "Embedding interactive questions", duration: 2000 },
  { icon: BarChart3, label: "Rendering final video", duration: 1500 },
];

const GenerateLesson = () => {
  const [file, setFile] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [completed, setCompleted] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = () => {
    setFile("Introduction_to_Quantum_Physics.pdf");
    setProcessing(true);
    setCurrentStep(0);
    setCompleted(false);
  };

  useEffect(() => {
    if (!processing || currentStep < 0) return;
    if (currentStep >= processingSteps.length) {
      setProcessing(false);
      setCompleted(true);
      return;
    }
    const timer = setTimeout(() => setCurrentStep((s) => s + 1), processingSteps[currentStep].duration);
    return () => clearTimeout(timer);
  }, [processing, currentStep]);

  const reset = () => {
    setFile(null);
    setProcessing(false);
    setCurrentStep(-1);
    setCompleted(false);
  };

  return (
    <DashboardLayout title="Generate Lesson">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!file && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(); }}
                onClick={handleUpload}
                className={`glass p-16 text-center cursor-pointer transition-all ${
                  dragOver ? "border-primary/50 bg-primary/5" : ""
                } card-hover`}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-display mb-2">Upload Lesson Document</h3>
                <p className="text-muted-foreground mb-6">
                  Drag & drop your PDF, DOCX, or text file here
                </p>
                <Button className="btn-glow">
                  Choose File
                </Button>
                <p className="text-xs text-muted-foreground mt-4">Supports PDF, DOCX, TXT • Max 50MB</p>
              </div>
            </motion.div>
          )}

          {file && !completed && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass p-8"
            >
              {/* File info */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 mb-8">
                <FileText className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{file}</p>
                  <p className="text-xs text-muted-foreground">2.4 MB • PDF</p>
                </div>
                <button onClick={reset} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="text-lg font-semibold font-display mb-6">AI Processing</h3>

              {/* Steps */}
              <div className="space-y-4">
                {processingSteps.map((step, i) => {
                  const done = i < currentStep;
                  const active = i === currentStep;
                  return (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        done ? "bg-accent/20" : active ? "bg-primary/20" : "bg-secondary/50"
                      }`}>
                        {done ? (
                          <Check className="h-5 w-5 text-accent" />
                        ) : active ? (
                          <Loader2 className="h-5 w-5 text-primary animate-spin" />
                        ) : (
                          <step.icon className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${done ? "text-accent" : active ? "text-foreground" : "text-muted-foreground"}`}>
                          {step.label}
                        </p>
                        {active && (
                          <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                              initial={{ width: "0%" }}
                              animate={{ width: "100%" }}
                              transition={{ duration: step.duration / 1000, ease: "linear" }}
                            />
                          </div>
                        )}
                      </div>
                      {done && <span className="text-xs text-accent">✓</span>}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {completed && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <Check className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold font-display mb-2">Lesson Ready!</h3>
              <p className="text-muted-foreground mb-8">Your AI-generated video lesson has been created successfully.</p>

              {/* Preview card */}
              <div className="glass p-4 rounded-xl mb-8 max-w-md mx-auto">
                <div className="aspect-video bg-secondary/50 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                  <div className="dot-pattern absolute inset-0 opacity-20" />
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center z-10">
                    <Play className="h-6 w-6 text-primary ml-0.5" />
                  </div>
                </div>
                <p className="text-sm font-medium">Introduction to Quantum Physics</p>
                <p className="text-xs text-muted-foreground">Duration: 12:34 • 8 interactive questions</p>
              </div>

              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Button className="btn-glow gap-2">
                  <Play className="h-4 w-4" /> Play Lesson
                </Button>
                <Button variant="outline" className="gap-2">
                  <Edit3 className="h-4 w-4" /> Edit Script
                </Button>
                <Button variant="outline" className="gap-2" onClick={reset}>
                  <RefreshCw className="h-4 w-4" /> New Lesson
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default GenerateLesson;
