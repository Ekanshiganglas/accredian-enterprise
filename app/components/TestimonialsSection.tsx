"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "VP of People & Culture",
    company: "TechNova Solutions",
    avatar: "PS",
    avatarBg: "bg-blue-500",
    quote:
      "Accredian Enterprise transformed our entire L&D approach. Within 6 months, our engineering teams had adopted Gen-AI tools, reducing delivery time by 35%. The ROI dashboards made it easy to present the value to leadership.",
    rating: 5,
    metric: "35% faster delivery",
    metricIcon: "⚡",
  },
  {
    name: "Rajesh Kumar",
    role: "Chief Learning Officer",
    company: "FinEdge Capital",
    avatar: "RK",
    avatarBg: "bg-green-500",
    quote:
      "The Fintech Innovation program was exactly what our teams needed. Expert mentors with real industry experience, not just academics. Our analysts now speak the language of modern finance. Highly recommended.",
    rating: 5,
    metric: "90% completion rate",
    metricIcon: "🎯",
  },
  {
    name: "Ananya Bose",
    role: "Head of Engineering",
    company: "CloudStack India",
    avatar: "AB",
    avatarBg: "bg-purple-500",
    quote:
      "Setting up was a breeze — we were live in 48 hours as promised. The skill gap analysis revealed blindspots we didn't even know we had. After the program, our team's confidence with data science tools skyrocketed.",
    rating: 5,
    metric: "48hr setup time",
    metricIcon: "🚀",
  },
  {
    name: "Vikram Malhotra",
    role: "Director of Strategy",
    company: "GrowthEdge Ventures",
    avatar: "VM",
    avatarBg: "bg-rose-500",
    quote:
      "The Leadership Elevation program is exceptional. Not generic soft-skills content — real frameworks used by top executives. My senior managers came back with actionable strategies that we're implementing company-wide.",
    rating: 5,
    metric: "4.9/5 NPS score",
    metricIcon: "⭐",
  },
  {
    name: "Sneha Patel",
    role: "CHRO",
    company: "Retail Titan Group",
    avatar: "SP",
    avatarBg: "bg-amber-500",
    quote:
      "Managing training for 5,000+ employees across 12 cities was a nightmare. Accredian's enterprise platform made it seamless. The SSO integration worked flawlessly, and the mobile-first approach meant higher engagement.",
    rating: 5,
    metric: "5,000+ employees trained",
    metricIcon: "👥",
  },
  {
    name: "Arjun Nair",
    role: "Product Director",
    company: "InnovateTech Labs",
    avatar: "AN",
    avatarBg: "bg-cyan-500",
    quote:
      "The Product & Innovation program gave our PMs a shared language and framework for the first time. Our product roadmaps are now data-driven and our launch success rate has improved dramatically.",
    rating: 5,
    metric: "60% better roadmaps",
    metricIcon: "📊",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCount = 3;

  const startIndex = activeIndex;
  const visible = [];
  for (let i = 0; i < visibleCount; i++) {
    visible.push(testimonials[(startIndex + i) % testimonials.length]);
  }

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag">Testimonials</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            Trusted by{" "}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Hear what enterprise leaders say about the impact Accredian has had
            on their teams and businesses.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 mb-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24" />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="text-6xl mb-6 opacity-30">"</div>
            <p className="text-xl md:text-2xl leading-relaxed mb-8 text-white/90 font-medium italic">
              {testimonials[activeIndex].quote}
            </p>
            <div className="flex items-center justify-center gap-4">
              <div
                className={`w-14 h-14 rounded-full ${testimonials[activeIndex].avatarBg} flex items-center justify-center text-white font-bold text-lg`}
              >
                {testimonials[activeIndex].avatar}
              </div>
              <div className="text-left">
                <p className="font-bold text-lg">
                  {testimonials[activeIndex].name}
                </p>
                <p className="text-blue-200 text-sm">
                  {testimonials[activeIndex].role},{" "}
                  {testimonials[activeIndex].company}
                </p>
              </div>
              <div className="ml-4 bg-white/20 rounded-xl px-4 py-2 text-center">
                <div className="text-xl">{testimonials[activeIndex].metricIcon}</div>
                <div className="text-sm font-bold">
                  {testimonials[activeIndex].metric}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`testimonial-card cursor-pointer border-2 transition-all ${
                activeIndex === i
                  ? "border-blue-500 shadow-lg shadow-blue-100"
                  : "border-transparent"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div
                  className={`w-9 h-9 rounded-full ${t.avatarBg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.company}</p>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs font-bold text-blue-600">
                    {t.metricIcon} {t.metric}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeIndex === i
                  ? "w-8 h-3 bg-blue-600"
                  : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
