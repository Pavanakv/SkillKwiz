import HeroCarousel from "@/components/hero-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 4-slide banner. It sits in normal flow directly under the sticky
          header, so nothing overlaps the header any more. */}
      <HeroCarousel />

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}