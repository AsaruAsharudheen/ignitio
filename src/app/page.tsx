import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import AboutSection from "@/components/sections/AboutSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import FeaturedProgram from "@/components/sections/FeaturedProgram";
import WhyLishSection from "@/components/sections/WhyLishSection";
import LearningExperience from "@/components/sections/LearningExperience";
import CareerSection from "@/components/sections/CareerSection";
import SuccessStories from "@/components/sections/SuccessStories";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ProgramsSection />
      <FeaturedProgram />
      <WhyLishSection />
      <LearningExperience />
      <CareerSection />
      <SuccessStories />
      <CTASection />
    </>
  );
}
