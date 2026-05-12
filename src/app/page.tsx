import { HeroSection } from "@/components/sections/home/HeroSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { FeaturesSection } from "@/components/sections/home/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/home/HowItWorksSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { CTASection } from "@/components/sections/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
