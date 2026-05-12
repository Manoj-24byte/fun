"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/Card";

const testimonials = [
  {
    name: "Riya Sharma",
    role: "Teen Freelancer",
    content: "Funngro gave me my first real-world project. I earned while learning and built a portfolio that helped me get into a top college.",
    avatar: "R",
    rating: 5,
    type: "teen",
  },
  {
    name: "TechNova Inc.",
    role: "Hiring Company",
    content: "The talent pool on Funngro is incredible. We hired three teens for a UI design project and their fresh perspective was exactly what we needed.",
    avatar: "T",
    rating: 5,
    type: "company",
  },
  {
    name: "Aryan Patel",
    role: "Content Creator Intern",
    content: "Balancing school and work was seamless. The platform is super secure, and the payments are always on time. Highly recommend it to all teens!",
    avatar: "A",
    rating: 5,
    type: "teen",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-secondary/20 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Stories of <span className="text-primary">Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted"
          >
            Hear from teens who kickstarted their careers and companies who found exceptional young talent.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full relative hover:-translate-y-2 transition-transform duration-300">
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-white/90 text-lg leading-relaxed mb-8 italic">
                  "{t.content}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${t.type === 'teen' ? 'bg-primary text-dark' : 'bg-accent text-dark'}`}>
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-muted">{t.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
