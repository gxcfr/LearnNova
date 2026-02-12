import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import {
  BookOpen, TrendingUp, Clock, Zap, ArrowUpRight,
  FileText, Video, BarChart3,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";

const statCards = [
  { icon: BookOpen, label: "Lessons Generated", value: "247", change: "+12%", color: "text-primary" },
  { icon: TrendingUp, label: "Avg Engagement", value: "91%", change: "+4.2%", color: "text-accent" },
  { icon: Clock, label: "AI Processing Time", value: "2m 14s", change: "-18%", color: "text-primary" },
  { icon: Zap, label: "Learning Efficiency", value: "87%", change: "+7.1%", color: "text-accent" },
];

const chartData = [
  { month: "Jul", lessons: 18, engagement: 72 },
  { month: "Aug", lessons: 31, engagement: 78 },
  { month: "Sep", lessons: 24, engagement: 81 },
  { month: "Oct", lessons: 42, engagement: 85 },
  { month: "Nov", lessons: 55, engagement: 88 },
  { month: "Dec", lessons: 38, engagement: 84 },
  { month: "Jan", lessons: 62, engagement: 91 },
];

const recentActivity = [
  { type: "video", title: "Organic Chemistry - Lesson 5", time: "2 hours ago", status: "Completed" },
  { type: "doc", title: "World History Module 3", time: "4 hours ago", status: "Processing" },
  { type: "analytics", title: "Physics Quiz Analysis", time: "Yesterday", status: "Ready" },
  { type: "video", title: "Linear Algebra Intro", time: "Yesterday", status: "Completed" },
  { type: "doc", title: "Biology Lab Notes", time: "2 days ago", status: "Completed" },
];

const getIcon = (type: string) => {
  switch (type) {
    case "video": return Video;
    case "doc": return FileText;
    case "analytics": return BarChart3;
    default: return FileText;
  }
};

const Dashboard = () => {
  return (
    <DashboardLayout title="Dashboard">
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <span className="flex items-center gap-0.5 text-xs text-accent">
                <ArrowUpRight className="h-3 w-3" />
                {card.change}
              </span>
            </div>
            <div className="text-2xl font-bold font-display">{card.value}</div>
            <div className="text-sm text-muted-foreground">{card.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4">Performance Overview</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="gradLessons" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(230, 75%, 58%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(230, 75%, 58%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradEngagement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 18%)" />
              <XAxis dataKey="month" stroke="hsl(215, 15%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 15%, 55%)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(225, 25%, 10%)",
                  border: "1px solid hsl(225, 15%, 18%)",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="lessons" stroke="hsl(230, 75%, 58%)" fill="url(#gradLessons)" strokeWidth={2} />
              <Area type="monotone" dataKey="engagement" stroke="hsl(185, 80%, 50%)" fill="url(#gradEngagement)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass p-6"
        >
          <h3 className="text-base font-semibold font-display mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((item, i) => {
              const Icon = getIcon(item.type);
              return (
                <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary/30 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.status === "Completed" ? "bg-accent/10 text-accent" :
                    item.status === "Processing" ? "bg-primary/10 text-primary shimmer" :
                    "bg-secondary text-secondary-foreground"
                  }`}>
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
