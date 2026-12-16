"use client";

import type React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Light illustration that replaces the old "skill assessment" icon image.
// Inline SVG, so there is no image file to go missing.
function LightIllustration() {
  return (
    <svg
      viewBox="0 0 320 230"
      className="mx-auto h-auto w-full max-w-sm"
      role="img"
      aria-label="Illustration of an online skill assessment"
    >
      <circle cx="160" cy="115" r="105" fill="#eaf4ff" />
      <circle cx="268" cy="44" r="14" fill="#fdf1cc" />
      <circle cx="46" cy="188" r="10" fill="#ffe3e8" />

      {/* Laptop */}
      <rect x="70" y="52" width="180" height="116" rx="10" fill="#ffffff" stroke="#c3dfff" strokeWidth="3" />
      <rect x="52" y="168" width="216" height="12" rx="6" fill="#c3dfff" />

      {/* Checklist on the screen */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="3">
        <path d="M88 82l6 6 11-12" stroke="#00a8e8" />
        <path d="M88 110l6 6 11-12" stroke="#00a8e8" />
        <path d="M88 138l6 6 11-12" stroke="#f6c648" />
      </g>
      <rect x="116" y="80" width="86" height="8" rx="4" fill="#c3dfff" />
      <rect x="116" y="108" width="64" height="8" rx="4" fill="#c3dfff" />
      <rect x="116" y="136" width="74" height="8" rx="4" fill="#c3dfff" />

      {/* Floating chart card */}
      <rect x="196" y="28" width="82" height="62" rx="10" fill="#ffffff" stroke="#c3dfff" strokeWidth="3" />
      <rect x="208" y="60" width="10" height="20" rx="2" fill="#00a8e8" />
      <rect x="225" y="48" width="10" height="32" rx="2" fill="#f73e5d" opacity="0.8" />
      <rect x="242" y="40" width="10" height="40" rx="2" fill="#f6c648" />
      <rect x="259" y="54" width="10" height="26" rx="2" fill="#00a8e8" opacity="0.7" />

      {/* Magnifier */}
      <circle cx="64" cy="64" r="16" fill="#ffffff" stroke="#00a8e8" strokeWidth="4" />
      <path d="M76 76l14 14" stroke="#00a8e8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function LoginSection() {
  const router = useRouter();

  // The real sign-in lives on /services, so the form hands off to it
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/services");
  };

  return (
    <section className="bg-[#000c2a] py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-xl md:flex-row">
          {/* Left side - Skill Assessment Library */}
          <div className="flex w-full flex-col justify-center bg-gradient-to-b from-white to-[#eaf4ff] p-8 md:w-1/2">
            <h2 className="mb-4 text-center text-4xl font-bold">
              <span className="text-[#f73e5d]">SKILL</span>
              <br />
              <span className="text-[#00a8e8]">ASSESSMENT</span>
              <br />
              <span className="text-[#f6c648]">LIBRARY</span>
            </h2>
            <LightIllustration />
          </div>

          {/* Right side - Login Form */}
          <div className="flex w-full items-center bg-[#00418d] p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">
                Sign in to Skill Kwiz
              </h2>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <input
                  type="password"
                  placeholder="Password"
                  aria-label="Password"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-white">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>
                  <a href="#" className="text-white hover:underline">
                    Forget Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-medium text-white transition-all hover:bg-opacity-90"
                >
                  Sign In
                </button>

                <p className="text-center text-white">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/services"
                    className="font-semibold text-[#f6c648] underline hover:text-white"
                  >
                    Sign Up
                  </Link>
                </p>

                <div className="text-center text-white">
                  <p className="mb-2">— Or Login with —</p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label="Login with Google"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                          fill="white"
                        />
                        <path d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z" fill="#DB4437" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Login with Apple"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}