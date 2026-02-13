import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import MemoryGallery from "@/components/MemoryGallery";
import LoveQuiz from "@/components/LoveQuiz";
import ScratchReveal from "@/components/ScratchReveal";
import LoveNote from "@/components/LoveNote";

const Index = () => {
  return (
    <div className="relative">
      <FloatingHearts />
      <HeroSection />
      <MemoryGallery />
      <LoveQuiz />
      <ScratchReveal />
      <LoveNote />
    </div>
  );
};

export default Index;
