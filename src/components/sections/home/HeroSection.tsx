"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/40 via-dark to-dark -z-10" />
      
      {/* Glowing Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px] -z-10" />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-white/10 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white/80">
                #1 Platform for Teen Freelancers
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Empowering Teens to <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Earn Through Real Projects
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto lg:mx-0">
              Funngro helps talented teens connect with companies, gain experience, and earn money before graduation.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Start Earning <ArrowRight size={20} />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Hire Talent
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-muted font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                <span>Verified Companies</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                <span>Guaranteed Payments</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:h-[600px] hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/80 to-transparent rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center">
              {/* Abstract Representation of Dashboard instead of real image to avoid broken links */}
              <div className="w-full h-full p-8 flex flex-col gap-6 opacity-70">
                <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse" />
                <div className="flex gap-6 h-32">
                  <div className="flex-1 bg-white/5 rounded-xl animate-pulse" />
                  <div className="flex-1 bg-white/5 rounded-xl animate-pulse delay-75" />
                  <div className="flex-1 bg-white/5 rounded-xl animate-pulse delay-150" />
                </div>
                <div className="flex-1 bg-white/5 rounded-xl animate-pulse delay-300" />
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-12 top-1/4 bg-dark/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">₹</span>
                </div>
                <div>
                  <p className="text-xs text-muted">Earned</p>
                  <p className="text-sm font-bold text-white">+₹5,000</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-8 bottom-1/4 bg-dark/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  🚀
                </div>
                <div>
                  <p className="text-xs text-muted">Project</p>
                  <p className="text-sm font-bold text-white">Completed!</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
