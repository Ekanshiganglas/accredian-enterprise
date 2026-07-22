"use client";

const features = [
  {
    icon: "📈",
    title: "ROI Dashboards",
    description:
      "Real-time performance tracking with actionable insights. Measure learning ROI, completion rates, and skill progression across your entire organization.",
    highlight: "Track ROI in real-time",
    color: "bg-blue-50",
    iconBg: "bg-blue-100",
  },
  {
    icon: "🔒",
    title: "Enterprise Security",
    description:
      "SOC 2 compliant platform with SSO integration, role-based access control, and data encryption. Built for global enterprise security requirements.",
    highlight: "SOC 2 Certified",
    color: "bg-green-50",
    iconBg: "bg-green-100",
  },
  {
    icon: "⚡",
    title: "Accelerated Learning",
    description:
      "Our proprietary methodology reduces time-to-competency by 40%. Industry-standard curriculum combined with AI-powered personalization.",
    highlight: "40% faster upskilling",
    color: "bg-amber-50",
    iconBg: "bg-amber-100",
  },
  {
    icon: "🧑‍🏫",
    title: "Expert Mentors",
    description:
      "Access to 40+ industry practitioners with 10+ years of experience. Live Q&A sessions, code reviews, and 1:1 career coaching.",
    highlight: "40+ industry experts",
    color: "bg-purple-50",
    iconBg: "bg-purple-100",
  },
  {
    icon: "🌐",
    title: "Flexible Delivery",
    description:
      "Live online, self-paced, or blended learning. Available 24/7 with mobile access. Multi-language support for global teams.",
    highlight: "Available globally",
    color: "bg-sky-50",
    iconBg: "bg-sky-100",
  },
  {
    icon: "🎓",
    title: "Verified Certifications",
    description:
      "Industry-recognized certificates that validate skills. LinkedIn-shareable credentials that employees are proud to display.",
    highlight: "Industry-recognized certs",
    color: "bg-rose-50",
    iconBg: "bg-rose-100",
  },
];

const comparisons = [
  {
    feature: "Customized learning paths",
    accredian: true,
    generic: false,
    inhouse: "Partial",
  },
  {
    feature: "Real-time ROI tracking",
    accredian: true,
    generic: false,
    inhouse: false,
  },
  {
    feature: "Expert mentors (10+ yrs)",
    accredian: true,
    generic: "Partial",
    inhouse: "Partial",
  },
  {
    feature: "SSO & Security integration",
    accredian: true,
    generic: false,
    inhouse: "Partial",
  },
  {
    feature: "Skill gap analysis",
    accredian: true,
    generic: false,
    inhouse: false,
  },
  {
    feature: "Dedicated success manager",
    accredian: true,
    generic: false,
    inhouse: false,
  },
  {
    feature: "Setup in 48 hours",
    accredian: true,
    generic: "Partial",
    inhouse: false,
  },
];

function CheckIcon({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <div className="flex justify-center">
        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="flex justify-center">
        <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <span className="text-amber-600 text-sm font-medium">{value}</span>
    </div>
  );
}

export default function WhySection() {
  return (
    <section id="why" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag">Why Accredian</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            Enterprise-Grade Features{" "}
            <span className="gradient-text">Built for Scale</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We go beyond generic training platforms to deliver measurable
            business outcomes with an enterprise-first approach.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`${feature.color} rounded-2xl p-6 card-hover border border-transparent hover:border-blue-100`}
            >
              <div
                className={`${feature.iconBg} w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4`}
              >
                {feature.icon}
              </div>
              <div className="inline-block bg-white px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-100 mb-3">
                ✓ {feature.highlight}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-50 rounded-3xl p-6 md:p-10">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Why Choose Accredian Over Alternatives?
            </h3>
            <p className="text-gray-500">
              See how we compare to generic platforms and in-house training.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium text-sm w-1/2">
                    Feature
                  </th>
                  <th className="text-center py-3 px-4 text-blue-600 font-bold text-sm bg-blue-50 rounded-t-xl">
                    Accredian
                  </th>
                  <th className="text-center py-3 px-4 text-gray-500 font-medium text-sm">
                    Generic Platforms
                  </th>
                  <th className="text-center py-3 px-4 text-gray-500 font-medium text-sm">
                    In-House Training
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr
                    key={i}
                    className={`border-t border-gray-200 ${
                      i % 2 === 0 ? "" : "bg-white/50"
                    }`}
                  >
                    <td className="py-4 px-4 text-gray-700 font-medium text-sm">
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 bg-blue-50/50">
                      <CheckIcon value={row.accredian} />
                    </td>
                    <td className="py-4 px-4">
                      <CheckIcon value={row.generic} />
                    </td>
                    <td className="py-4 px-4">
                      <CheckIcon value={row.inhouse} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-primary"
            >
              Get Started Free →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
