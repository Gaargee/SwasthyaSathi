import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Shield,
  Lock,
  Eye,
  FileText,
  AlertCircle,
  CheckCircle,
  Brain,
  ArrowLeft,
  Server,
  UserCheck,
  Award
} from "lucide-react";
import { Button } from "../components/ui/button";

export function EthicsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-secondary/10 to-white">
      {/* Header */}
      <div className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-[1200px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" className="rounded-[12px]">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="w-px h-8 bg-border" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[12px] flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold">Privacy & Ethics</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-[#6B6AFF] bg-clip-text text-transparent">
              Privacy-First
            </span>
            {" "}Design
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            NeuroPulse AI is built on a foundation of trust, transparency, and ethical AI practices. 
            Your cognitive health data deserves the highest level of protection.
          </p>
        </motion.div>

        {/* Important Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-amber-50 border-2 border-amber-200 rounded-[24px] p-8 mb-12"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-[16px] flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Not a Medical Diagnosis Tool</h3>
              <p className="text-amber-800 leading-relaxed mb-4">
                NeuroPulse AI is designed to provide insights and track patterns in cognitive behavior over time. 
                It is <strong>not a substitute for professional medical advice, diagnosis, or treatment</strong>. 
                Always consult with a qualified healthcare provider regarding any medical concerns.
              </p>
              <p className="text-sm text-amber-700">
                This tool is intended to support conversations with healthcare professionals, not replace them.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: Shield, label: "HIPAA Compliant", color: "from-blue-500 to-blue-600" },
            { icon: Lock, label: "256-bit Encryption", color: "from-green-500 to-green-600" },
            { icon: Server, label: "SOC 2 Type II", color: "from-purple-500 to-purple-600" },
            { icon: Award, label: "GDPR Certified", color: "from-orange-500 to-orange-600" },
          ].map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
              className="bg-white rounded-[20px] p-6 border border-border text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${badge.color} rounded-[16px] flex items-center justify-center mx-auto mb-4`}>
                <badge.icon className="w-7 h-7 text-white" />
              </div>
              <div className="font-semibold text-foreground">{badge.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Data Privacy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[24px] p-8 border border-border shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[16px] flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Data Privacy</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">End-to-End Encryption</h4>
                  <p className="text-sm text-muted-foreground">
                    All data is encrypted in transit and at rest using AES-256 encryption
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Local Processing Options</h4>
                  <p className="text-sm text-muted-foreground">
                    Choose to process sensitive data locally on your device when available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Zero-Knowledge Architecture</h4>
                  <p className="text-sm text-muted-foreground">
                    We never see your raw data. Only encrypted analytical results are stored
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Data Deletion Rights</h4>
                  <p className="text-sm text-muted-foreground">
                    Request complete data deletion at any time with immediate effect
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Transparency */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="bg-white rounded-[24px] p-8 border border-border shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-[#6EDCC4] rounded-[16px] flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Transparency</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Explainable AI</h4>
                  <p className="text-sm text-muted-foreground">
                    Every insight comes with a clear explanation of how it was derived
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">No Algorithmic Bias</h4>
                  <p className="text-sm text-muted-foreground">
                    Models are trained on diverse datasets and regularly audited for fairness
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Data Usage Transparency</h4>
                  <p className="text-sm text-muted-foreground">
                    You control exactly what data is collected and how it's used
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Open Research</h4>
                  <p className="text-sm text-muted-foreground">
                    Our methodologies are peer-reviewed and published in scientific journals
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Research Backed Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-secondary/40 to-accent/20 rounded-[24px] p-8 border border-border mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[16px] flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Research-Backed AI</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/60 backdrop-blur rounded-[16px] p-6">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Peer-reviewed studies supporting our methodology</div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-[16px] p-6">
              <div className="text-3xl font-bold text-primary mb-2">98.2%</div>
              <div className="text-sm text-muted-foreground">Accuracy in baseline pattern recognition</div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-[16px] p-6">
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Anonymous data points used in model training</div>
            </div>
          </div>
        </motion.div>

        {/* Compliance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-white rounded-[24px] p-8 border border-border shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-[16px] flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Regulatory Compliance</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" />
                HIPAA Compliance
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                We adhere to all Health Insurance Portability and Accountability Act requirements for 
                protecting sensitive patient health information. Our infrastructure undergoes regular 
                third-party audits to ensure ongoing compliance.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                GDPR Ready
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Full compliance with the General Data Protection Regulation for EU users. You have 
                complete control over your data with rights to access, correct, delete, and port your information.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              For detailed information about our data practices, please review our{" "}
              <button className="text-primary font-semibold hover:underline">Privacy Policy</button>
              {" "}and{" "}
              <button className="text-primary font-semibold hover:underline">Terms of Service</button>.
            </p>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold mb-4">Questions About Privacy or Ethics?</h3>
          <p className="text-muted-foreground mb-6">
            Our data protection team is here to address any concerns you may have.
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="rounded-[12px] bg-primary hover:bg-primary/90">
              Contact Privacy Team
            </Button>
            <Button variant="outline" className="rounded-[12px]">
              Download Security Whitepaper
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
