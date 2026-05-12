"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircle2, LayoutDashboard, Users, Zap, Briefcase, Award } from "lucide-react";

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"teens" | "companies">("teens");

  const teenBenefits = [
    { title: "Earn While Learning", desc: "Get paid for real projects while managing your studies.", icon: <Zap className="text-primary" /> },
    { title: "Build Portfolio", desc: "Showcase verified projects to future employers.", icon: <Briefcase className="text-primary" /> },
    { title: "Industry Exposure", desc: "Work with top professionals and learn industry standards.", icon: <Award className="text-primary" /> },
    { title: "Flexible Work", desc: "Choose your own hours and work remotely from anywhere.", icon: <LayoutDashboard className="text-primary" /> },
  ];

  const companyBenefits = [
    { title: "Affordable Talent", desc: "Hire enthusiastic teens at competitive rates.", icon: <Zap className="text-accent" /> },
    { title: "Fast Hiring", desc: "Connect with available talent instantly without long processes.", icon: <Users className="text-accent" /> },
    { title: "Creative Ideas", desc: "Bring fresh, Gen-Z perspectives to your projects.", icon: <Award className="text-accent" /> },
    { title: "Verified Profiles", desc: "Every teen is vetted to ensure quality and reliability.", icon: <CheckCircle2 className="text-accent" /> },
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 to-transparent -z-10" />
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Opportunities for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Everyone</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted mb-12 max-w-2xl mx-auto"
          >
            Whether you're a student looking to gain experience or a company searching for fresh talent, Funngro is the bridge.
          </motion.p>

          {/* Toggle Tabs */}
          <div className="flex bg-secondary/50 p-1.5 rounded-full w-full max-w-md mx-auto border border-white/10 relative">
            <button
              onClick={() => setActiveTab("teens")}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-colors z-10 ${
                activeTab === "teens" ? "text-dark" : "text-white/70 hover:text-white"
              }`}
            >
              For Teens
            </button>
            <button
              onClick={() => setActiveTab("companies")}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-colors z-10 ${
                activeTab === "companies" ? "text-dark" : "text-white/70 hover:text-white"
              }`}
            >
              For Companies
            </button>
            <div 
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-full transition-transform duration-300 ease-out z-0 ${
                activeTab === "teens" ? "bg-primary translate-x-0 left-1.5" : "bg-accent translate-x-[calc(100%+6px)] left-1.5"
              }`} 
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 relative min-h-[500px]">
        <div className="container mx-auto px-6 max-w-6xl">
          <AnimatePresence mode="wait">
            {activeTab === "teens" ? (
              <motion.div
                key="teens"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Benefits */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Why start as a Teen Freelancer?</h2>
                    <p className="text-muted mb-8">Stop waiting for graduation. Start building your career now by taking on projects that match your skills and passion.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {teenBenefits.map((b, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="mt-1">{b.icon}</div>
                          <div>
                            <h4 className="font-bold text-white text-sm mb-1">{b.title}</h4>
                            <p className="text-xs text-muted leading-relaxed">{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button className="mt-10">Create Teen Profile</Button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full" />
                    <Card className="p-8 border-primary/20">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                        <h4 className="font-bold">Available Projects</h4>
                        <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">Live</span>
                      </div>
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="bg-secondary/50 p-4 rounded-lg flex justify-between items-center hover:bg-secondary transition-colors">
                            <div>
                              <p className="font-semibold text-sm">Frontend UI Task</p>
                              <p className="text-xs text-muted">React • Tailwind</p>
                            </div>
                            <span className="text-primary font-bold text-sm">₹2000</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="companies"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Benefits */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="order-2 md:order-1 relative">
                    <div className="absolute inset-0 bg-accent/20 blur-3xl -z-10 rounded-full" />
                    <Card className="p-8 border-accent/20">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                        <h4 className="font-bold">Teen Profiles</h4>
                        <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded">Verified</span>
                      </div>
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-4 bg-secondary/50 p-4 rounded-lg hover:bg-secondary transition-colors">
                            <div className="w-10 h-10 rounded-full bg-accent text-dark flex items-center justify-center font-bold">
                              T{i}
                            </div>
                            <div>
                              <p className="font-semibold text-sm">Creative Designer</p>
                              <p className="text-xs text-muted">Figma • Illustration</p>
                            </div>
                            <div className="ml-auto flex text-accent">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                  <div className="order-1 md:order-2">
                    <h2 className="text-3xl font-bold mb-6">Why Hire Teen Talent?</h2>
                    <p className="text-muted mb-8">Access a pool of highly motivated, digitally-native teenagers ready to bring fresh ideas and energy to your projects.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {companyBenefits.map((b, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="mt-1">{b.icon}</div>
                          <div>
                            <h4 className="font-bold text-white text-sm mb-1">{b.title}</h4>
                            <p className="text-xs text-muted leading-relaxed">{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="secondary" className="mt-10 border border-accent text-accent bg-transparent hover:bg-accent hover:text-dark">Post a Project</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4 text-left">
            {[
              { q: "Is it safe for teens to work?", a: "Yes. All companies are verified, and payments are held in escrow to ensure complete security for our teen freelancers." },
              { q: "What kind of projects are available?", a: "Projects range from graphic design, social media management, data entry, basic coding, to content writing." },
              { q: "How do payments work?", a: "Companies pay upfront into a secure escrow. Once the teen completes the project and it's approved, the money is transferred to the teen's bank account." }
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h4 className="font-bold text-lg mb-2">{faq.q}</h4>
                <p className="text-muted text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
