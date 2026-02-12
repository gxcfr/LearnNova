import { useState } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Upload, User, Play, Loader2, Check, Volume2, Smile, Image } from "lucide-react";

const InstructorAvatar = () => {
  const [processing, setProcessing] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [speed, setSpeed] = useState([1.0]);

  const handleGenerate = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setGenerated(true);
    }, 3000);
  };

  return (
    <DashboardLayout title="AI Instructor Avatar">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left - Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Upload Photo */}
          <div className="glass p-6">
            <h3 className="text-base font-semibold font-display mb-4">Instructor Photo</h3>
            <div className="w-32 h-32 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer">
              <User className="h-10 w-10 text-muted-foreground" />
            </div>
            <Button variant="outline" className="w-full gap-2">
              <Upload className="h-4 w-4" /> Upload Photo
            </Button>
          </div>

          {/* Customization */}
          <div className="glass p-6 space-y-5">
            <h3 className="text-base font-semibold font-display">Customization</h3>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Volume2 className="h-4 w-4 text-muted-foreground" /> Voice Style</Label>
              <Select defaultValue="professional">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                  <SelectItem value="calm">Calm & Soothing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 justify-between">
                <span className="flex items-center gap-2"><Play className="h-4 w-4 text-muted-foreground" /> Speaking Speed</span>
                <span className="text-xs text-muted-foreground">{speed[0]}x</span>
              </Label>
              <Slider value={speed} onValueChange={setSpeed} min={0.5} max={2} step={0.1} />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Smile className="h-4 w-4 text-muted-foreground" /> Emotion Tone</Label>
              <Select defaultValue="neutral">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="warm">Warm</SelectItem>
                  <SelectItem value="serious">Serious</SelectItem>
                  <SelectItem value="excited">Excited</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Image className="h-4 w-4 text-muted-foreground" /> Background Theme</Label>
              <Select defaultValue="classroom">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="classroom">Classroom</SelectItem>
                  <SelectItem value="studio">Modern Studio</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                  <SelectItem value="nature">Nature</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button className="w-full btn-glow h-12 text-base gap-2" onClick={handleGenerate} disabled={processing}>
            {processing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
            {processing ? "Generating..." : "Generate Instructor Video"}
          </Button>
        </motion.div>

        {/* Right - Preview */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4">Preview</h3>
          <div className="aspect-video bg-secondary/30 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="dot-pattern absolute inset-0 opacity-20" />
            {processing ? (
              <div className="flex flex-col items-center gap-3 z-10">
                <Loader2 className="h-10 w-10 text-primary animate-spin" />
                <p className="text-sm text-muted-foreground">Generating avatar...</p>
              </div>
            ) : generated ? (
              <div className="flex flex-col items-center gap-3 z-10">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center animate-glow-pulse">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Avatar generated • Looping preview</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs text-accent">Speaking...</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 z-10">
                <User className="h-10 w-10 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Upload a photo and configure settings to preview</p>
              </div>
            )}
          </div>
          {generated && (
            <div className="mt-4 p-3 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-2">
              <Check className="h-4 w-4 text-accent flex-shrink-0" />
              <p className="text-sm text-accent">Avatar generated successfully! Ready to use in lessons.</p>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default InstructorAvatar;
