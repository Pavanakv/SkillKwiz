import Link from "next/link";
import Reveal from "@/components/reveal";

const cards = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    tilt: "md:-rotate-3",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    tilt: "md:rotate-0",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    tilt: "md:rotate-3",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    // Solid brand blue underneath, so the white text is readable even
    // before the background image has loaded.
    <section className="relative overflow-hidden bg-[#00418d] py-10 text-white md:py-12">
      {/* Background banner */}
      <img
        src="/images/homepage/why_choose_banner_2.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Globe animation, kept behind the cards */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center opacity-40">
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          aria-hidden="true"
          className="w-full max-w-2xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mb-2 text-center text-3xl font-bold">
            Why Choose{" "}
            <span>
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-center text-sm">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </Reveal>

        {/* Cards sit in a normal grid, so they never overlap each other */}
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.15} className="flex">
              <div
                className={`flex w-full flex-col rounded-lg bg-white p-6 text-black shadow-lg transition-transform duration-300 hover:-translate-y-2 md:hover:rotate-0 ${card.tilt}`}
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                    {/* object-contain: the whole GIF is visible, nothing is cropped */}
                    <img
                      src={card.gif}
                      alt={`${card.title} animation`}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                </div>
                <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">
                  {card.title}
                </h3>
                <p className="text-center text-sm text-gray-700">{card.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center">
          <h3 className="mb-3 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-6 max-w-2xl text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-medium text-black transition-all hover:bg-opacity-90"
          >
            Get Started
          </Link>
        </Reveal>
      </div>
    </section>
  );
}