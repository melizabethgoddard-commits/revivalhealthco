import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Activity,
  Leaf,
  Thermometer,
  Scale,
  Battery,
  CircleDot,
  Brain,
  Lightbulb,
  Apple,
  Moon,
  Bug,
  Wind,
  Flame,
  HeartPulse,
} from "lucide-react";

const WhatIsFunctionalMedicine = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-[#F4EFE6]">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
                What Is Functional Medicine Health Coaching?
              </h1>
              <h2 className="text-2xl md:text-3xl text-accent font-serif mb-8">
                A Root-Cause Approach to Better Health
              </h2>
              <div className="text-lg md:text-xl text-foreground/80 space-y-6 text-left md:text-center">
                <p>
                  If you've been told your labs are normal but you still don't
                  feel well, you're not alone.
                </p>
                <p>
                  Many people struggle with fatigue, weight gain, digestive
                  issues, hormone imbalances, inflammation, and chronic symptoms
                  without ever getting clear answers.
                </p>
                <p className="font-bold text-primary">
                  Functional medicine health coaching takes a different
                  approach.
                </p>
                <div className="bg-white/50 p-6 md:p-8 rounded-xl border border-border/50 inline-block w-full max-w-2xl mx-auto mt-4 shadow-sm">
                  <p className="mb-4">Instead of asking:</p>
                  <p className="font-serif text-xl md:text-2xl font-bold text-primary mb-6">
                    "What disease do you have?"
                  </p>
                  <p className="mb-4">We ask:</p>
                  <p className="font-serif text-xl md:text-2xl font-bold text-accent">
                    "Why is this happening?"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Condition Grid Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
                  Could Functional Medicine Health Coaching Help You?
                </h2>
                <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
                  At Revival Health Collective, we've helped patients address a
                  wide range of chronic health concerns, including:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: ShieldAlert, text: "Autoimmune Conditions" },
                  { icon: Activity, text: "Hormone Imbalances" },
                  {
                    icon: Leaf,
                    text: "Digestive Issues & Gut Health Concerns",
                  },
                  {
                    icon: Thermometer,
                    text: "Perimenopause & Menopause Symptoms",
                  },
                  {
                    icon: Scale,
                    text: "Weight Gain & Metabolic Health Challenges",
                  },
                  { icon: HeartPulse, text: "Metabolic Dysfunction & Insulin" },
                  { icon: Battery, text: "Chronic Fatigue & Low Energy" },
                  { icon: CircleDot, text: "Thyroid Conditions" },
                  {
                    icon: Brain,
                    text: "Anxiety, Mood Changes & Stress-Related Symptoms",
                  },
                  {
                    icon: Lightbulb,
                    text: "Brain Fog & Cognitive Performance Concerns",
                  },
                  { icon: Apple, text: "Food Sensitivities & Allergies" },
                  { icon: Moon, text: "Sleep Issues" },
                  { icon: Bug, text: "Chronic Lyme Disease" },
                  { icon: Wind, text: "Mold-Related Illness" },
                  { icon: Flame, text: "PANS/PANDAS" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 bg-secondary/10 p-4 rounded-lg border border-border/50 hover:bg-secondary/20 transition-colors"
                  >
                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="font-medium text-foreground/90">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center max-w-3xl mx-auto">
                <p className="text-lg text-foreground/80 italic">
                  If you're struggling with symptoms that haven't been fully
                  explained—or simply want a proactive approach to optimizing
                  your health—functional medicine health coaching may be the
                  missing piece.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It's Different Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center text-[#D6A85C]">
                Why Functional Medicine Health Coaching Is Different
              </h2>

              <div className="space-y-6 text-lg md:text-xl text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
                <p className="font-bold text-xl md:text-2xl text-center mb-8">
                  Your body is an interconnected system.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center mb-8">
                  <div className="bg-background/10 p-4 rounded-lg backdrop-blur-sm">
                    Your gut affects your immune system.
                  </div>
                  <div className="bg-background/10 p-4 rounded-lg backdrop-blur-sm">
                    Your hormones affect your metabolism.
                  </div>
                  <div className="bg-background/10 p-4 rounded-lg backdrop-blur-sm">
                    Your sleep affects your energy.
                  </div>
                  <div className="bg-background/10 p-4 rounded-lg backdrop-blur-sm">
                    Your stress affects nearly everything.
                  </div>
                </div>

                <p className="text-center">
                  When one area becomes imbalanced, symptoms can show up
                  throughout the body.
                </p>
                <p className="text-center">
                  Rather than focusing on symptoms alone, functional medicine
                  health coaching works to identify and address the underlying
                  factors contributing to your health concerns.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 bg-[#F4EFE6]">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
                Conventional Medicine vs. Our Approach
              </h2>

              <div className="hidden md:grid grid-cols-3 gap-0 bg-white rounded-2xl shadow-sm border border-border/50 overflow-hidden">
                {/* Header */}
                <div className="p-6 bg-secondary/10 font-bold text-lg text-primary border-b border-border/50">
                  Focus Area
                </div>
                <div className="p-6 bg-secondary/10 font-bold text-lg text-foreground/70 border-b border-l border-border/50">
                  Conventional Medicine
                </div>
                <div className="p-6 bg-primary text-primary-foreground font-bold text-lg border-b border-primary">
                  Our Approach
                </div>

                {/* Rows */}
                {[
                  {
                    area: "Primary Focus",
                    conv: "Symptom management",
                    ours: "Root-cause resolution",
                  },
                  {
                    area: "Time with Patient",
                    conv: "10-15 minute visits",
                    ours: "60-90 minute in-depth consultations",
                  },
                  {
                    area: "Primary Treatment",
                    conv: "Often relies on medication",
                    ours: "Lifestyle, nutrition, targeted supplements",
                  },
                  {
                    area: "Testing Approach",
                    conv: "Standard basic labs",
                    ours: "Advanced functional & comprehensive testing",
                  },
                  {
                    area: "Care Plan",
                    conv: "One-size-fits-all protocols",
                    ours: "Highly personalized roadmaps",
                  },
                  {
                    area: "Ultimate Goal",
                    conv: "Absence of diagnosed disease",
                    ours: "Optimal health, longevity, and vitality",
                  },
                ].map((row, i, arr) => (
                  <React.Fragment key={i}>
                    <div
                      className={`p-6 font-medium text-primary bg-secondary/5 ${i !== arr.length - 1 ? "border-b border-border/50" : ""}`}
                    >
                      {row.area}
                    </div>
                    <div
                      className={`p-6 text-foreground/70 border-l border-border/50 ${i !== arr.length - 1 ? "border-b border-border/50" : ""}`}
                    >
                      {row.conv}
                    </div>
                    <div
                      className={`p-6 bg-primary/5 text-primary font-medium border-l border-border/50 relative ${i !== arr.length - 1 ? "border-b border-border/50" : ""}`}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                      {row.ours}
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Mobile View */}
              <div className="md:hidden space-y-6">
                {[
                  {
                    area: "Primary Focus",
                    conv: "Symptom management",
                    ours: "Root-cause resolution",
                  },
                  {
                    area: "Time with Patient",
                    conv: "10-15 minute visits",
                    ours: "60-90 minute in-depth consultations",
                  },
                  {
                    area: "Primary Treatment",
                    conv: "Often relies on medication",
                    ours: "Lifestyle, nutrition, targeted supplements",
                  },
                  {
                    area: "Testing Approach",
                    conv: "Standard basic labs",
                    ours: "Advanced functional & comprehensive testing",
                  },
                  {
                    area: "Care Plan",
                    conv: "One-size-fits-all protocols",
                    ours: "Highly personalized roadmaps",
                  },
                  {
                    area: "Ultimate Goal",
                    conv: "Absence of diagnosed disease",
                    ours: "Optimal health, longevity, and vitality",
                  },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-sm border border-border/50 overflow-hidden"
                  >
                    <div className="p-4 bg-secondary/10 font-bold text-primary border-b border-border/50">
                      {row.area}
                    </div>
                    <div className="p-4 border-b border-border/50">
                      <span className="text-sm text-foreground/50 uppercase tracking-wider font-bold block mb-1">
                        Conventional
                      </span>
                      <span className="text-foreground/70">{row.conv}</span>
                    </div>
                    <div className="p-4 bg-primary/5 relative">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                      <span className="text-sm text-primary/70 uppercase tracking-wider font-bold block mb-1">
                        Our Approach
                      </span>
                      <span className="text-primary font-medium">
                        {row.ours}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-secondary/20 rounded-2xl p-8 md:p-12 border border-border/50">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
                  Our Approach
                </h2>

                <p className="text-lg text-foreground/80 mb-6 text-center">
                  At Revival Health Collective, we focus on:
                </p>

                <ul className="space-y-4 max-w-2xl mx-auto mb-10">
                  {[
                    "Identifying root causes",
                    "Advanced testing when appropriate",
                    "Personalized nutrition and lifestyle strategies",
                    "Hormone, gut, metabolic, and immune health",
                    "Disease prevention and healthy aging",
                    "Empowering you with the tools to take control of your health",
                  ].map((point, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="bg-accent/20 p-1 rounded-full text-accent mt-1 flex-shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-lg text-foreground/90 font-medium">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="text-center text-lg text-foreground/80 space-y-2">
                  <p className="font-bold text-primary">
                    No cookie-cutter plans. No one-size-fits-all solutions.
                  </p>
                  <p>
                    Just a personalized roadmap designed for your unique health
                    story.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* The Goal & CTA Section */}
        <section className="py-20 bg-[#F4EFE6]">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
                The Goal
              </h2>

              <div className="text-xl text-foreground/80 space-y-6 mb-12">
                <p>Our goal isn't simply to help you manage symptoms.</p>
                <p className="font-medium text-foreground">
                  Our goal is to help you understand your body, restore your
                  health, and create the energy, vitality, and confidence to
                  fully enjoy your life.
                </p>
              </div>

              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-border/50">
                <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                  Ready to learn more?
                </h3>
                <p className="text-foreground/80 mb-8">
                  Schedule a Clarity Call to discover whether functional
                  medicine is right for you.
                </p>
                <a
                  href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className="bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90 text-lg px-8 font-bold"
                  >
                    Schedule a Clarity Call
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WhatIsFunctionalMedicine;
