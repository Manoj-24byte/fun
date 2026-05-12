"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-dark to-accent/10 -z-10" />
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-secondary/40 backdrop-blur-md border border-white/10 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Inner highlight */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Start Building Your Career <br className="hidden md:block" />
            <span className="text-primary">Before Graduation</span>
          </h2>
          
          <p className="text-xl text-muted mb-10 max-w-2xl mx-auto">
            Join thousands of teens earning and learning every day. Or find the perfect young talent to bring fresh ideas to your company.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="w-full sm:w-auto px-10 py-4 text-lg">
              Join as Teen
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto px-10 py-4 text-lg border border-white/10 hover:border-white/30">
              Hire Talent
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
