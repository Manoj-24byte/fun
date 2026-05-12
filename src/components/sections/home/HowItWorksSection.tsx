"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, Building2, IndianRupee } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Create Profile",
    description: "Sign up and build your portfolio showcasing your skills and interests.",
    icon: <UserPlus className="w-6 h-6 text-dark" />,
    color: "bg-primary",
  },
  {
    num: "02",
    title: "Apply for Projects",
    description: "Browse through hundreds of live projects and internships that match your skills.",
    icon: <Search className="w-6 h-6 text-white" />,
    color: "bg-accent",
  },
  {
    num: "03",
    title: "Work with Companies",
    description: "Collaborate with real companies, deliver great work, and gain experience.",
    icon: <Building2 className="w-6 h-6 text-dark" />,
    color: "bg-primary",
  },
  {
    num: "04",
    title: "Get Paid",
    description: "Receive your well-deserved earnings directly into your bank account securely.",
    icon: <IndianRupee className="w-6 h-6 text-white" />,
    color: "bg-accent",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 hidden lg:block" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            How <span className="text-accent">Funngro</span> Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted"
          >
            Four simple steps to start earning and building your professional profile today.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative text-center group"
            >
              {/* Connector Line for Mobile/Tablet */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block lg:hidden absolute top-10 left-[60%] w-full h-[1px] bg-white/10" />
              )}
              
              <div className="mx-auto w-20 h-20 rounded-2xl bg-secondary/80 border border-white/10 flex items-center justify-center mb-6 relative group-hover:-translate-y-2 transition-transform duration-300 shadow-xl backdrop-blur-md">
                <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step.color}`}>
                  {step.num}
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.color}`}>
                  {step.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-muted leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
