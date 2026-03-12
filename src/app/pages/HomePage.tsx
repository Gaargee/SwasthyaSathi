import { motion } from "motion/react";
import {
  Smartphone,
  Wifi,
  Languages,
  FileText,
  Activity,
  Mic,
  Database,
  FileBarChart,
  TrendingUp,
  Clock,
  Users,
  CheckCircle2,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const problems = [
    {
      icon: Wifi,
      title: "Poor Internet Connectivity",
      description: "Limited network access in rural areas",
    },
    {
      icon: Languages,
      title: "Language Barriers",
      description: "Digital tools only in English",
    },
    {
      icon: FileText,
      title: "Excessive Paperwork",
      description: "Manual record keeping burden",
    },
    {
      icon: Activity,
      title: "Lack of Decision Support",
      description: "No medical guidance available",
    },
  ];

  const features = [
    {
      icon: Activity,
      title: "AI Symptom Analysis",
      description: "Intelligent health assessment powered by AI",
      color: "bg-accent",
    },
    {
      icon: Mic,
      title: "Voice Input in Local Languages",
      description: "Speak in Hindi, Tamil, Telugu & more",
      color: "bg-secondary",
    },
    {
      icon: Database,
      title: "Offline Data Entry",
      description: "Works without internet connection",
      color: "bg-primary",
    },
    {
      icon: FileBarChart,
      title: "Digital Patient Records",
      description: "Secure electronic health records",
      color: "bg-accent",
    },
    {
      icon: FileText,
      title: "Automated Reports",
      description: "Generate reports instantly",
      color: "bg-secondary",
    },
  ];

  const stats = [
    {
      icon: TrendingUp,
      value: "40%",
      label: "Faster Patient Diagnosis",
    },
    {
      icon: Clock,
      value: "60%",
      label: "Reduced Paperwork",
    },
    {
      icon: Users,
      value: "500K+",
      label: "Health Workers Supported",
    },
    {
      icon: CheckCircle2,
      value: "95%",
      label: "Improved Healthcare Access",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-border bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SwasthyaSathi</h1>
                <p className="text-xs text-muted-foreground">Govt. of India</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                About
              </button>
              <button className="px-6 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50 to-white py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-primary/20 mb-6">
                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground">
                  Digital India Initiative
                </span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                SwasthyaSathi
              </h1>

              <p className="text-xl lg:text-2xl text-primary font-semibold mb-6">
                AI-Powered Support for Rural Health Workers
              </p>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Empowering ASHA workers and frontline healthcare staff with intelligent tools,
                voice assistance in local languages, and offline capabilities to serve rural India better.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl">
                  Get Started
                </button>
                <button className="px-8 py-4 bg-white text-primary border-2 border-primary rounded-lg font-medium hover:bg-primary/5 transition-all">
                  Learn More
                </button>
              </div>

              <div className="flex items-center gap-8 mt-10 pt-10 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-1 bg-primary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Saffron</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-1 bg-white border-2 border-gray-300 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">White</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-1 bg-secondary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Green</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709544768668-19c08a8a51a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGhlYWx0aCUyMHdvcmtlciUyMHNtYXJ0cGhvbmUlMjBydXJhbHxlbnwxfHx8fDE3NzMxNTA0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="ASHA worker using smartphone for healthcare"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Trusted by</p>
                    <p className="text-lg font-bold text-secondary">5 Lakh+ Workers</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Challenges in Rural Healthcare
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Understanding the barriers faced by frontline health workers in rural India
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((problem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                  <problem.icon className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                <p className="text-sm text-muted-foreground">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              How SwasthyaSathi Helps
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform provides comprehensive support for frontline workers with 
              intelligent features designed specifically for rural healthcare delivery
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-8 border-2 border-border hover:border-primary/50 hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Platform Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple, intuitive interface designed for field workers
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary via-accent to-secondary p-4 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                <div className="w-3 h-3 bg-white/50 rounded-full"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-white font-medium">SwasthyaSathi Dashboard</span>
              </div>
            </div>

            <div className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Patient Registration */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Patient Registration
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Patient Name</label>
                      <input
                        type="text"
                        placeholder="Enter patient name"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        defaultValue="Rajesh Kumar"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Age</label>
                      <input
                        type="text"
                        placeholder="Enter age"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        defaultValue="45"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Village</label>
                      <input
                        type="text"
                        placeholder="Enter village name"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        defaultValue="Rampur"
                      />
                    </div>
                  </div>
                </div>

                {/* Symptom Input */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <Mic className="w-5 h-5 text-secondary" />
                    Symptom Input
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Describe Symptoms (Voice/Text)</label>
                      <textarea
                        rows={4}
                        placeholder="Speak or type symptoms in your language..."
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                        defaultValue="बुखार और सिरदर्द 3 दिनों से"
                      />
                    </div>
                    <button className="w-full px-4 py-3 bg-secondary text-white rounded-lg font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2">
                      <Mic className="w-5 h-5" />
                      Record Voice (Hindi)
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Recommendation Panel */}
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-accent/30">
                <h3 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-accent" />
                  AI Health Recommendation
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">
                      <strong>Likely Diagnosis:</strong> Viral fever with headache
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">
                      <strong>Recommended Action:</strong> Prescribe paracetamol, rest, and hydration
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">
                      <strong>Follow-up:</strong> Check if symptoms persist beyond 5 days
                    </p>
                  </div>
                </div>
              </div>

              {/* Report Button */}
              <div className="mt-8 flex justify-center">
                <button className="px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
                  <FileBarChart className="w-5 h-5" />
                  Generate & Send Report
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Real Impact on Rural Healthcare
            </h2>
            <p className="text-lg text-muted-foreground">
              Measurable improvements across India's healthcare ecosystem
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary via-accent to-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <Smartphone className="w-7 h-7 text-primary" />
            </div>
            <div className="text-white">
              <h3 className="text-xl font-bold">SwasthyaSathi</h3>
              <p className="text-sm text-white/80">Government of India</p>
            </div>
          </div>

          <div className="text-center text-white/90 text-sm max-w-3xl mx-auto mb-6">
            <p className="font-medium">
              Digital Health Innovation Initiative – Supporting Rural Healthcare in India
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20 text-center text-white/70 text-sm">
            <p>© 2026 SwasthyaSathi. All rights reserved. Ministry of Health & Family Welfare, Government of India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
