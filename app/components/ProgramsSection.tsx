"use client";

import { useState } from "react";

const domains = [
  {
    icon: "🤖",
    title: "Gen-AI Mastery",
    description:
      "From prompt engineering to building AI-powered applications. Equip your team to leverage the AI revolution.",
    courses: ["Prompt Engineering", "LLM Fine-tuning", "AI Strategy", "ChatGPT for Business"],
    level: "All Levels",
    duration: "4-12 weeks",
    bg: "from-violet-500 to-purple-600",
    lightBg: "bg-violet-50",
    lightBorder: "border-violet-200",
    tag: "Most Popular",
    tagBg: "bg-violet-100 text-violet-700",
  },
  {
    icon: "🎯",
    title: "Product & Innovation",
    description:
      "Build product leaders who can ideate, prioritize, and deliver products that create real business value.",
    courses: ["Product Strategy", "Agile & Scrum", "User Research", "Go-to-Market"],
    level: "Mid-Senior",
    duration: "6-16 weeks",
    bg: "from-blue-500 to-indigo-600",
    lightBg: "bg-blue-50",
    lightBorder: "border-blue-200",
    tag: "High Demand",
    tagBg: "bg-blue-100 text-blue-700",
  },
  {
    icon: "👑",
    title: "Leadership Elevation",
    description:
      "Develop high-impact leaders who inspire teams, drive change, and deliver exceptional business results.",
    courses: ["Executive Leadership", "Strategic Thinking", "Change Management", "Executive Communication"],
    level: "Senior",
    duration: "8-20 weeks",
    bg: "from-amber-500 to-orange-600",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
    tag: "Executive",
    tagBg: "bg-amber-100 text-amber-700",
  },
  {
    icon: "📊",
    title: "Tech & Data Insights",
    description:
      "Empower your teams with data literacy, analytics, and modern engineering skills to make data-driven decisions.",
    courses: ["Data Analytics", "Python for Business", "SQL Mastery", "BI & Visualization"],
    level: "All Levels",
    duration: "6-14 weeks",
    bg: "from-emerald-500 to-teal-600",
    lightBg: "bg-emerald-50",
    lightBorder: "border-emerald-200",
    tag: "Trending",
    tagBg: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: "⚙️",
    title: "Digital Enterprise",
    description:
      "Drive digital transformation across operations, processes, and culture to stay competitive.",
    courses: ["Digital Strategy", "Process Automation", "Cloud Adoption", "DevOps Culture"],
    level: "Mid-Senior",
    duration: "4-12 weeks",
    bg: "from-rose-500 to-pink-600",
    lightBg: "bg-rose-50",
    lightBorder: "border-rose-200",
    tag: "Strategic",
    tagBg: "bg-rose-100 text-rose-700",
  },
  {
    icon: "💰",
    title: "Fintech Innovation",
    description:
      "Navigate the fast-evolving fintech landscape with cutting-edge skills in blockchain, payments, and financial modeling.",
    courses: ["DeFi & Blockchain", "Payment Systems", "Risk Analytics", "Regulatory Compliance"],
    level: "Specialized",
    duration: "6-16 weeks",
    bg: "from-cyan-500 to-sky-600",
    lightBg: "bg-cyan-50",
    lightBorder: "border-cyan-200",
    tag: "Niche",
    tagBg: "bg-cyan-100 text-cyan-700",
  },
];

export default function ProgramsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="programs" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag">Programs</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            Domain Expertise{" "}
            <span className="gradient-text">That Matters</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Six high-impact domains carefully designed to address the most
            critical skill needs of modern enterprises.
          </p>
        </div>

        {/* Domain Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {domains.map((domain, i) => (
            <div
              key={i}
              className={`domain-card relative overflow-hidden ${
                hoveredIndex === i ? `${domain.lightBorder}` : ""
              }`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Tag */}
              <div
                className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${domain.tagBg}`}
              >
                {domain.tag}
              </div>

              {/* Icon */}
              <div
                className={`icon-bg w-14 h-14 rounded-2xl ${domain.lightBg} flex items-center justify-center text-3xl mb-4`}
              >
                {domain.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {domain.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {domain.description}
              </p>

              {/* Meta */}
              <div className="flex gap-4 mb-4">
                <div className="text-xs text-gray-400">
                  <span className="font-semibold text-gray-600">Level:</span>{" "}
                  {domain.level}
                </div>
                <div className="text-xs text-gray-400">
                  <span className="font-semibold text-gray-600">Duration:</span>{" "}
                  {domain.duration}
                </div>
              </div>

              {/* Courses */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Sample Courses
                </p>
                <div className="flex flex-wrap gap-2">
                  {domain.courses.map((course, j) => (
                    <span
                      key={j}
                      className={`text-xs px-2 py-1 rounded-lg ${domain.lightBg} ${domain.lightBorder} border font-medium text-gray-700`}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover overlay CTA */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${domain.bg} flex items-center justify-center transition-opacity duration-300 rounded-2xl ${
                  hoveredIndex === i ? "opacity-95" : "opacity-0"
                }`}
              >
                <div className="text-center text-white p-6">
                  <div className="text-5xl mb-4">{domain.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{domain.title}</h3>
                  <p className="text-white/80 text-sm mb-6">
                    {domain.description}
                  </p>
                  <button
                    onClick={() =>
                      document
                        .querySelector("#contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="bg-white text-gray-900 font-semibold px-6 py-2 rounded-xl hover:bg-opacity-90 transition-colors cursor-pointer"
                  >
                    Explore Program →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Row */}
        <div className="text-center">
          <p className="text-gray-500 mb-4">
            Don&apos;t see what you&apos;re looking for?
          </p>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-primary"
          >
            Request Custom Training Program
          </button>
        </div>
      </div>
    </section>
  );
}
