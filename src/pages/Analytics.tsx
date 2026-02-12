import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, BarChart, Bar,
} from "recharts";
import { Brain, Target, TrendingUp, Lightbulb, User, BookOpen, Award } from "lucide-react";

const accuracyData = [
  { week: "W1", accuracy: 62 }, { week: "W2", accuracy: 68 },
  { week: "W3", accuracy: 71 }, { week: "W4", accuracy: 65 },
  { week: "W5", accuracy: 78 }, { week: "W6", accuracy: 82 },
  { week: "W7", accuracy: 79 }, { week: "W8", accuracy: 88 },
];

const difficultyData = [
  { level: "Easy", count: 45 }, { level: "Medium", count: 32 },
  { level: "Hard", count: 18 }, { level: "Expert", count: 5 },
];

const radarData = [
  { subject: "Physics", score: 85 }, { subject: "Chemistry", score: 72 },
  { subject: "Biology", score: 90 }, { subject: "Math", score: 78 },
  { subject: "History", score: 65 }, { subject: "Literature", score: 88 },
];

const insights = [
  { icon: Target, text: "Student struggles with quantum mechanics concepts. Recommend additional visual aids.", type: "warning" },
  { icon: TrendingUp, text: "Engagement improved 23% after adding interactive questions at 3-minute intervals.", type: "success" },
  { icon: Lightbulb, text: "Consider breaking Lesson 7 into two shorter segments for better retention.", type: "info" },
];

const tooltipStyle = {
  background: "hsl(225, 25%, 10%)",
  border: "1px solid hsl(225, 15%, 18%)",
  borderRadius: "12px",
  fontSize: "12px",
};

const Analytics = () => {
  return (
    <DashboardLayout title="Adaptive Analytics">
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Student Profile */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
              <User className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold font-display">Alex Johnson</h3>
              <p className="text-sm text-muted-foreground">Grade 11 • Science Track</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Completion", value: "84%" },
              { label: "Engagement", value: "91" },
              { label: "Difficulty", value: "Medium" },
              { label: "Streak", value: "12 days" },
            ].map((stat) => (
              <div key={stat.label} className="bg-secondary/30 rounded-xl p-3 text-center">
                <div className="text-lg font-bold font-display">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Accuracy Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Accuracy Over Time
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={accuracyData}>
              <defs>
                <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 18%)" />
              <XAxis dataKey="week" stroke="hsl(215, 15%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 15%, 55%)" fontSize={12} domain={[50, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="accuracy" stroke="hsl(185, 80%, 50%)" fill="url(#accGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {/* Concept Mastery Radar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Brain className="h-4 w-4 text-accent" /> Concept Mastery
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(225, 15%, 18%)" />
              <PolarAngleAxis dataKey="subject" stroke="hsl(215, 15%, 55%)" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="hsl(225, 15%, 18%)" fontSize={10} />
              <Radar dataKey="score" stroke="hsl(230, 75%, 58%)" fill="hsl(230, 75%, 58%)" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Difficulty Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" /> Difficulty Progression
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={difficultyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 18%)" />
              <XAxis dataKey="level" stroke="hsl(215, 15%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 15%, 55%)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="hsl(230, 75%, 58%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-accent" /> AI Insights
          </h3>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div key={i} className={`p-3 rounded-xl border text-sm ${
                insight.type === "warning" ? "border-destructive/20 bg-destructive/5" :
                insight.type === "success" ? "border-accent/20 bg-accent/5" :
                "border-primary/20 bg-primary/5"
              }`}>
                <div className="flex gap-2">
                  <insight.icon className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                    insight.type === "warning" ? "text-destructive" :
                    insight.type === "success" ? "text-accent" : "text-primary"
                  }`} />
                  <p className="text-muted-foreground leading-relaxed text-xs">{insight.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass p-6"
      >
        <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" /> Learning Recommendations
        </h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { title: "Review Quantum Mechanics", desc: "Revisit wave functions and probability distributions", priority: "High" },
            { title: "Practice Thermodynamics", desc: "Complete 5 more practice problems on heat transfer", priority: "Medium" },
            { title: "Explore Organic Chemistry", desc: "Ready to advance to reaction mechanisms", priority: "Low" },
          ].map((rec) => (
            <div key={rec.title} className="bg-secondary/20 rounded-xl p-4 hover:bg-secondary/30 transition-colors">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                rec.priority === "High" ? "bg-destructive/10 text-destructive" :
                rec.priority === "Medium" ? "bg-primary/10 text-primary" :
                "bg-accent/10 text-accent"
              }`}>{rec.priority}</span>
              <h4 className="text-sm font-semibold mt-2 mb-1">{rec.title}</h4>
              <p className="text-xs text-muted-foreground">{rec.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default Analytics;
