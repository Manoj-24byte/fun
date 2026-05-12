"use client";

import { motion } from "framer-motion";
import { Briefcase, Clock, ShieldCheck, TrendingUp, GraduationCap, FolderOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Real World Projects",
    description: "Work on live projects from top companies and gain practical experience that matters.",
    icon: <Briefcase className="w-8 h-8 text-primary" />,
  },
  {
    title: "Flexible Working",
    description: "Choose your own hours. Work from anywhere and balance your studies perfectly.",
    icon: <Clock className="w-8 h-8 text-accent" />,
  },
  {
    title: "Secure Payments",
    description: "Guaranteed and timely payments for every completed milestone and project.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
  },
  {
    title: "Skill Development",
    description: "Learn new tools and technologies while working on challenging assignments.",
    icon: <TrendingUp className="w-8 h-8 text-accent" />,
  },
  {
    title: "Career Growth",
    description: "Get a head start in your career with impressive internships before graduation.",
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
  },
  {
    title: "Portfolio Building",
    description: "Create a strong portfolio of verified work to stand out to future employers.",
    icon: <FolderOpen className="w-8 h-8 text-accent" />,
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Why Choose <span className="text-primary">Funngro</span>?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted"
          >
            Everything you need to kickstart your professional journey and build a successful freelance career while still in school or college.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-primary/50 transition-colors duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-dark flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
