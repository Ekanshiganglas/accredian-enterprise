"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  teamSize: string;
  program: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    teamSize: "",
    program: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Info */}
          <div>
            <div className="section-tag">Get Started</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 mt-2">
              Ready to{" "}
              <span className="gradient-text">Transform</span>{" "}
              Your Team?
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Talk to our enterprise specialists. We&apos;ll analyze your needs
              and design a tailored training program that delivers measurable
              results.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: "🎯",
                  title: "Free Skill Gap Analysis",
                  desc: "Comprehensive assessment of your team's current capabilities",
                },
                {
                  icon: "📋",
                  title: "Custom Program Design",
                  desc: "Tailored curriculum aligned with your business objectives",
                },
                {
                  icon: "⚡",
                  title: "48-Hour Setup",
                  desc: "Get your team started within 2 business days",
                },
                {
                  icon: "📈",
                  title: "ROI Guarantee",
                  desc: "Measurable results or we work with you until you see them",
                },
              ].map((b, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{b.title}</p>
                    <p className="text-gray-500 text-sm">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <p className="font-semibold text-gray-900 mb-3">
                Prefer to reach us directly?
              </p>
              <div className="space-y-2">
                <a
                  href="mailto:enterprise@accredian.com"
                  className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
                >
                  <span>📧</span> enterprise@accredian.com
                </a>
                <a
                  href="tel:+917969860039"
                  className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
                >
                  <span>📞</span> +91 79698 60039
                </a>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <span>🕐</span> Mon-Sat, 9 AM – 7 PM IST
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div>
            {submitted ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-10 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-500 mb-6">
                  Your request has been received. Our enterprise specialist will
                  contact you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      phone: "",
                      teamSize: "",
                      program: "",
                      message: "",
                    });
                  }}
                  className="btn-primary"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                id="lead-form"
                className="bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Book a Free Demo
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="field-name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        errors.name
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="field-email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        errors.email
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="field-company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        errors.company
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      }`}
                    />
                    {errors.company && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="field-phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none transition-colors"
                    />
                  </div>

                  {/* Team Size */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Team Size
                    </label>
                    <select
                      name="teamSize"
                      id="field-team-size"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none transition-colors bg-white"
                    >
                      <option value="">Select team size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="500+">500+ employees</option>
                    </select>
                  </div>

                  {/* Program Interest */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Program of Interest
                    </label>
                    <select
                      name="program"
                      id="field-program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none transition-colors bg-white"
                    >
                      <option value="">Select a program</option>
                      <option value="gen-ai">Gen-AI Mastery</option>
                      <option value="product">Product & Innovation</option>
                      <option value="leadership">Leadership Elevation</option>
                      <option value="tech-data">Tech & Data Insights</option>
                      <option value="digital">Digital Enterprise</option>
                      <option value="fintech">Fintech Innovation</option>
                      <option value="custom">Custom Program</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Requirements
                    </label>
                    <textarea
                      name="message"
                      id="field-message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell us about your training goals, specific challenges, or any custom requirements..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="submit-btn"
                  disabled={loading}
                  className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-base hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Book Your Free Demo →"
                  )}
                </button>

                <p className="text-center text-xs text-gray-400 mt-3">
                  🔒 Your information is secure and will never be shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
