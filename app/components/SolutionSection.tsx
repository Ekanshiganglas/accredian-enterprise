"use client";

import { useState } from "react";

const steps = [
  {
    number: 1,
    icon: "🔍",
    title: "Skill Gap Analysis",
    description:
      "We begin by conducting a comprehensive assessment of your team's current capabilities versus the skills needed to achieve your business objectives.",
    features: [
      "Individual competency mapping",
      "Team-level skill inventory",
      "Industry benchmark comparison",
      "Priority skill identification",
    ],
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    number: 2,
    icon: "📋",
    title: "Customized Training Plan",
    description:
      "Based on the analysis, our experts design a tailored learning roadmap that aligns perfectly with your organization's goals and timelines.",
    features: [
      "Role-specific learning paths",
      "Flexible scheduling options",
      "Blended learning formats",
      "Milestone-based progress tracking",
    ],
    color: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50",
    border: "border-sky-200",
  },
  {
    number: 3,
    icon: "🚀",
    title: "Flexible Program Delivery",
    description:
      "Programs are delivered through multiple formats—live sessions, self-paced modules, and hands-on projects—ensuring maximum flexibility.",
    features: [
      "Live expert-led sessions",
      "On-demand video content",
      "Real-world project assignments",
      "1:1 mentor support",
    ],
    color: "from-purple-500 to-indigo-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

export default function SolutionSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag">Our Approach</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            How We{" "}
            <span className="gradient-text">Transform</span>{" "}
            Your Workforce
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Our proven three-step framework ensures your training investment
            delivers measurable business outcomes—every time.
          </p>
        </div>

        {/* Steps Tabs (Desktop) */}
        <div className="flex gap-2 mb-10 bg-gray-100 rounded-2xl p-2 max-w-lg mx-auto">
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeStep === i
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Step {step.number}
            </button>
          ))}
        </div>

        {/* Active Step Detail */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
          <div
            key={activeStep}
            className="animate-fade-in-up"
          >
            <div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl text-3xl ${steps[activeStep].bg} mb-6`}
            >
              {steps[activeStep].icon}
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold bg-gradient-to-r ${steps[activeStep].color}`}
              >
                {steps[activeStep].number}
              </span>
              <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Step {steps[activeStep].number} of 3
              </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {steps[activeStep].title}
            </h3>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              {steps[activeStep].description}
            </p>
            <ul className="space-y-3">
              {steps[activeStep].features.map((feat, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center bg-gradient-to-r ${steps[activeStep].color} flex-shrink-0`}
                  >
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{feat}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 btn-primary"
            >
              Start Your Journey →
            </button>
          </div>

          {/* Right visual */}
          <div
            className={`${steps[activeStep].bg} ${steps[activeStep].border} border-2 rounded-3xl p-8 relative overflow-hidden`}
          >
            <div className="absolute top-4 right-4 text-6xl opacity-10">
              {steps[activeStep].icon}
            </div>
            <div className="text-6xl mb-6 text-center">
              {steps[activeStep].icon}
            </div>
            <div className="space-y-4">
              {steps[activeStep].features.map((feat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-r ${steps[activeStep].color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                  >
                    {i + 1}
                  </div>
                  <span className="text-gray-700 font-medium text-sm">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 3 step cards overview */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              onClick={() => setActiveStep(i)}
              className={`step-card card-hover cursor-pointer border-2 transition-all ${
                activeStep === i
                  ? `${step.border} shadow-lg`
                  : "border-transparent"
              }`}
            >
              <div className="step-number bg-gradient-to-r from-blue-600 to-sky-500">
                {step.number}
              </div>
              <div className="text-3xl mb-4 mt-2">{step.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
