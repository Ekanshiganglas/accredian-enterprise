"use client";

const trustedCompanies = [
  "Google", "Microsoft", "Amazon", "Flipkart", "Tata", "Infosys",
  "Wipro", "HCL", "Deloitte", "HDFC", "Paytm", "Zomato",
];

export default function TrustedSection() {
  return (
    <section className="py-16 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-gray-500 font-medium text-sm uppercase tracking-widest">
            Trusted by 200+ leading enterprises worldwide
          </p>
        </div>

        {/* Scrolling logos */}
        <div className="relative">
          <div className="flex gap-8 animate-[scroll_30s_linear_infinite] w-max">
            {[...trustedCompanies, ...trustedCompanies].map((company, i) => (
              <div
                key={i}
                className="flex items-center justify-center bg-white rounded-xl px-6 py-3 shadow-sm border border-gray-100 min-w-[140px] h-14 hover:shadow-md transition-shadow"
              >
                <span className="text-gray-600 font-bold text-sm tracking-wide">
                  {company}
                </span>
              </div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10" />
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </div>
    </section>
  );
}
