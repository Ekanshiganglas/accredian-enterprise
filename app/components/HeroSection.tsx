"use client";

import { useState, useEffect, useRef } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function Counter({ end, suffix = "", prefix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const stats = [
    { value: 200, suffix: "+", label: "Enterprise Clients" },
    { value: 50000, suffix: "+", label: "Employees Trained" },
    { value: 95, suffix: "%", label: "Satisfaction Rate" },
    { value: 40, suffix: "+", label: "Expert Mentors" },
  ];

  return (
    <section
      id="home"
      className="hero-gradient min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 md:pt-40 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <div className="section-tag mb-6">🚀 Enterprise Learning Platform</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Upskill Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-300">
                Entire Workforce
              </span>{" "}
              at Scale
            </h1>
            <p className="text-blue-100/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Transform your organization with tailored learning paths,
              industry-expert mentors, and real-time ROI tracking. From Gen-AI
              to Leadership — we&apos;ve got you covered.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary animate-pulse-glow text-base"
              >
                Get a Free Demo →
              </button>
              <button
                onClick={() =>
                  document
                    .querySelector("#solutions")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-secondary text-base"
              >
                Explore Programs
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-blue-200">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm">No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm">Setup in 48 hours</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm">Dedicated success manager</span>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="hidden lg:block animate-float">
            <div className="glass-card rounded-2xl p-6 relative">
              <div className="bg-white/5 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-semibold">Learning Progress</span>
                  <span className="text-sky-400 text-sm font-medium">This Quarter</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Gen-AI Mastery", progress: 78, color: "bg-sky-400" },
                    { label: "Product Management", progress: 65, color: "bg-blue-400" },
                    { label: "Leadership", progress: 90, color: "bg-purple-400" },
                    { label: "Data Science", progress: 55, color: "bg-green-400" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm text-blue-200 mb-1">
                        <span>{item.label}</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Active Learners", value: "2,847", icon: "👥" },
                  { label: "Courses Done", value: "1,240", icon: "📚" },
                  { label: "Avg Score", value: "94.2%", icon: "⭐" },
                  { label: "Hours Saved", value: "8,600", icon: "⏱️" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 rounded-xl p-3 text-center"
                  >
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-white font-bold text-lg">{stat.value}</div>
                    <div className="text-blue-300 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-white/10">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-blue-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L480 40L960 60L1440 20V80H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
