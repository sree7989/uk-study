"use client";

export default function UkTrustSection() {

  const handleApplyNow = () => {
    const target = document.getElementById("uk-apply-form");
    if (!target) return;

    const y = target.getBoundingClientRect().top + window.pageYOffset - 80;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
   <section className="w-full bg-white pt-0 pb-24 -mt-6 md:-mt-10">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
            Why Students Trust <span className="text-orange-500">VJC Overseas</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We don’t just process applications — we guide students through every
            decision with clarity, honesty, and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="relative pl-10">
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-orange-200 pointer-events-none" />

            {[
              { title: "Student-First Approach", desc: "Every recommendation is based on your profile, budget, and long-term career goals." },
              { title: "Transparent Guidance", desc: "No fake promises, no hidden charges — just honest advice." },
              { title: "Strong UK Network", desc: "Direct university tie-ups for faster offers." },
              { title: "End-to-End Support", desc: "From profile evaluation to post-arrival guidance." },
            ].map((item, i) => (
              <div key={i} className="relative mb-12">
                <div className="absolute -left-[2.15rem] top-1 w-5 h-5 rounded-full bg-orange-500" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[
              { value: "1,000+", label: "UK Admissions" },
              { value: "98%", label: "Visa Success Rate" },
              { value: "15+", label: "Years of Expertise" },
              { value: "100%", label: "Transparent Process" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-orange-200 rounded-3xl px-10 py-14 text-center shadow-sm"
              >
                <div className="text-4xl font-bold text-orange-500 mb-4">
                  {stat.value}
                </div>
                <p className="text-gray-700 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-14 relative z-20">
          <button
            data-apply
            className="relative z-20 px-14 py-4 rounded-full bg-orange-500 text-white font-semibold text-lg hover:bg-orange-600 transition"
          >
            Apply Now
          </button>
        </div>

      </div>
    </section>
  );
}
