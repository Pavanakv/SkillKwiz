"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

// The 4 banner slides, matching https://skillkwizz-website.vercel.app/
// Edit the wording here if skillkwiz.com uses different text.
const slides: HeroSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % slides.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + slides.length) % slides.length),
    []
  );

  // Auto-advance every 5s; restarts whenever the slide changes manually
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next, current]);

  return (
    <section
      className="relative h-[440px] w-full overflow-hidden bg-[#00418d] md:h-[520px]"
      aria-roledescription="carousel"
      aria-label="SkillKwiz highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => {
        const active = index === current;
        return (
          <div
            key={slide.title}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.backgroundImage}
              alt={`${slide.title} background`}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-10 text-center text-white">
              <div className="mb-6 flex flex-wrap items-center justify-center gap-2 md:gap-3">
                {slide.letters.map((letter, i) => (
                  <div
                    key={i}
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0066cc] text-2xl font-bold shadow-md md:h-16 md:w-16 md:text-3xl"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <h2 className="mb-3 text-3xl font-bold md:text-5xl">
                {slide.title}
              </h2>
              <p className="mb-6 max-w-xl text-base text-white/90 md:text-lg">
                {slide.description}
              </p>
              <Link
                href="/services"
                tabIndex={active ? 0 : -1}
                className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-8 py-3 font-medium text-white transition hover:bg-opacity-90"
              >
                Get Started
              </Link>
            </div>
          </div>
        );
      })}

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md transition hover:bg-white md:left-6"
      >
        <ChevronLeft className="h-6 w-6 text-[#00418d]" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md transition hover:bg-white md:right-6"
      >
        <ChevronRight className="h-6 w-6 text-[#00418d]" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              index === current ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}