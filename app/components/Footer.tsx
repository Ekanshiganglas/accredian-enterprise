"use client";

const footerLinks = {
  Programs: [
    "Gen-AI Mastery",
    "Product & Innovation",
    "Leadership Elevation",
    "Tech & Data Insights",
    "Digital Enterprise",
    "Fintech Innovation",
  ],
  Company: [
    "About Accredian",
    "Our Mentors",
    "Case Studies",
    "Blog",
    "Careers",
    "Press",
  ],
  Support: [
    "Help Center",
    "Privacy Policy",
    "Terms of Service",
    "Security",
    "Accessibility",
    "Contact Us",
  ],
};

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Scale Your Team&apos;s Skills?
          </h3>
          <p className="text-blue-100 mb-6 text-lg max-w-xl mx-auto">
            Join 200+ enterprises already transforming their workforce with
            Accredian.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleNavClick("#contact")}
              className="bg-white text-blue-600 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Get Started Free →
            </button>
            <button
              onClick={() => handleNavClick("#contact")}
              className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <span className="font-bold text-xl text-white">Accredian</span>
                <span className="text-blue-400 text-xs block leading-none font-medium">
                  Enterprise
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Empowering enterprises with tailored workforce upskilling
              solutions. Trusted by 200+ global companies.
            </p>
            <div className="flex gap-3">
              {[
                {
                  icon: "in",
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                { icon: "tw", href: "https://twitter.com", label: "Twitter" },
                {
                  icon: "yt",
                  href: "https://youtube.com",
                  label: "YouTube",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center text-gray-400 hover:text-white transition-all text-xs font-bold"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-white transition-colors hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Accredian. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-500 text-sm hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 text-sm hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-500 text-sm hover:text-white transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
