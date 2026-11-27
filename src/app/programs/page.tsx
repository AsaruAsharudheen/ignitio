import ProgramsSection from "@/components/sections/ProgramsSection";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Programs | LISH Education",
  description: "Explore our career-focused programs in Digital Marketing, Web Development, Design and more."
};

export default function ProgramsPage() {
  return (
    <div className="pt-24">
      <div className="bg-plum text-white py-24 px-6 md:px-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Our <span className="text-orange">Programs</span></h1>
        <p className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto">
          Industry-aligned courses designed to equip you with the practical skills employers demand.
        </p>
      </div>
      <ProgramsSection />
      <CTASection />
    </div>
  );
}
