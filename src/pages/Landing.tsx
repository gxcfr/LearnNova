import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Video, Brain, MessageSquare, BarChart3, FileText, Mic,
  Play, ArrowRight, Sparkles, Zap, Check, Star, Users, Clock,
  BookOpen, Shield, Globe,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const features = [
  { icon: Video, title: "AI Video Lesson Generator", desc: "Automatically convert documents into professional video lectures with AI narration." },
  { icon: Mic, title: "Talking Instructor Avatar", desc: "Create lifelike AI instructors that deliver lessons with natural speech and gestures." },
  { icon: MessageSquare, title: "Real-Time Interactive Questions", desc: "Embed adaptive questions that appear during video playback to test comprehension." },
  { icon: Brain, title: "Adaptive Learning Engine", desc: "AI adjusts difficulty and content based on individual student performance patterns." },
  { icon: BarChart3, title: "Performance Analytics", desc: "Deep insights into engagement, accuracy, and learning progression over time." },
  { icon: FileText, title: "Automated Script Creation", desc: "Upload any document and get a polished teaching script in seconds." },
];

const stats = [
  { value: "10,000+", label: "Lessons Generated" },
  { value: "92%", label: "Engagement Increase" },
  { value: "2.5M", label: "Questions Answered" },
  { value: "150+", label: "Institutions" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    desc: "Perfect for individual educators",
    features: ["5 AI video lessons/month", "Basic instructor avatar", "Standard analytics", "Email support"],
    highlight: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    desc: "For teams and departments",
    features: ["Unlimited AI videos", "Custom instructor avatars", "Advanced analytics", "Priority support", "API access", "Team collaboration"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For institutions at scale",
    features: ["Everything in Pro", "SSO & LMS integration", "Dedicated account manager", "Custom AI training", "SLA guarantee", "On-premise option"],
    highlight: false,
  },
];

const pipelineSteps = [
  { icon: FileText, label: "Document" },
  { icon: Brain, label: "AI Processing" },
  { icon: Mic, label: "Instructor" },
  { icon: Video, label: "Video" },
  { icon: MessageSquare, label: "Interactive" },
  { icon: BarChart3, label: "Analytics" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <span className="text-xl font-bold font-display gradient-text">Learnova</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="nav-link">Features</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#demo" className="nav-link">Demo</a>
            <Link to="/login"><Button variant="ghost" size="sm">Log In</Button></Link>
            <Link to="/login"><Button size="sm" className="btn-glow">Get Started</Button></Link>
          </div>
          <Link to="/login" className="md:hidden">
            <Button size="sm" className="btn-glow">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 relative overflow-hidden">
        <div className="dot-pattern absolute inset-0 opacity-60" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[150px] opacity-30"
          style={{ background: "linear-gradient(135deg, hsl(230 75% 58% / 0.5), hsl(185 80% 50% / 0.3))" }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-muted-foreground mb-6">
                <Zap className="h-3.5 w-3.5 text-accent" />
                AI-Powered Education Platform
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-[1.1] mb-6">
                Turn Lessons Into{" "}
                <span className="gradient-text-hero">Intelligent Interactive Videos</span>
                {" "}with AI
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Upload your lesson material and let AI generate engaging instructor-style videos
                with adaptive learning and real-time analytics.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/dashboard">
                  <Button size="lg" className="btn-glow px-8 h-12 text-base">
                    Generate Your First Lesson
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent" /> No credit card</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent" /> Free tier</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent" /> Setup in 2 min</span>
              </div>
            </motion.div>

            {/* Right - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                <img src={heroBg} alt="AI Neural Network" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                {/* Pipeline overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center justify-between gap-2">
                    {pipelineSteps.map((step, i) => (
                      <motion.div
                        key={step.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.12 }}
                        className="flex flex-col items-center gap-1"
                      >
                        <div className="glass rounded-lg p-2 sm:p-3">
                          <step.icon className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                        </div>
                        <span className="text-[10px] text-muted-foreground hidden sm:block">{step.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-xl p-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Brain className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">AI Processing</p>
                    <p className="text-[10px] text-muted-foreground">98% accuracy</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">Powerful AI Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to create intelligent, engaging learning experiences at scale
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className="glass p-6 card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold font-display mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-border/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold font-display gradient-text mb-2">{s.value}</div>
                <div className="text-muted-foreground text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Preview */}
      <section id="demo" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">See It In Action</h2>
            <p className="text-muted-foreground text-lg">Watch how Learnova transforms a simple document into an interactive lesson</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto glass p-1.5 rounded-2xl shadow-2xl"
            style={{ boxShadow: "0 0 60px hsl(230 75% 58% / 0.15)" }}
          >
            <div className="bg-secondary/50 rounded-xl aspect-video flex flex-col items-center justify-center gap-4 relative overflow-hidden">
              <div className="dot-pattern absolute inset-0 opacity-30" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-glow-pulse">
                  <Play className="h-8 w-8 text-primary ml-1" />
                </div>
                <p className="text-muted-foreground text-sm">Click to watch the demo</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg">Start free, scale as you grow</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className={`glass p-8 card-hover relative ${plan.highlight ? "border-primary/50 ring-1 ring-primary/20" : ""}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold btn-glow">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold font-display mb-1">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold font-display">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-accent flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/login">
                  <Button className={`w-full ${plan.highlight ? "btn-glow" : ""}`} variant={plan.highlight ? "default" : "outline"}>
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-accent" />
                <span className="text-lg font-bold font-display gradient-text">Learnova</span>
              </div>
              <p className="text-muted-foreground text-sm">AI-powered education platform transforming how the world learns.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "API", "Integrations"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Support", links: ["Help Center", "Documentation", "Status", "Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>© 2026 Learnova. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
