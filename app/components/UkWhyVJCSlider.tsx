"use client";

import { useEffect, useState } from "react";

const DATA = [
  { title: "NO INITIAL DEPOSIT REQUIRED", desc: "Flexible payment options available at many partner universities (university-specific).", icon: "💳" },
  { title: "SCHOLARSHIPS UP TO £10,000", desc: "Access merit-based and need-based scholarships, subject to eligibility and university criteria.", icon: "🏅" },
  { title: "FREE PROCESSING", desc: "No hidden charges—transparent support from start to finish.", icon: "💰" },

  { title: "FAST OFFER LETTERS", desc: "Receive offer letters in as little as 48 hours.", icon: "⏱️" },
  { title: "CAS WITHOUT INTERVIEW", desc: "CAS issued for eligible students without interviews.", icon: "👤" },
  { title: "UNIVERSITY TIE-UPS", desc: "Direct partnerships with reputed UK universities.", icon: "🏫" },

  { title: "VISA GUIDANCE", desc: "Complete UK visa assistance and documentation support.", icon: "🛂" },
  { title: "IELTS ASSISTANCE", desc: "IELTS training, materials, and exam guidance.", icon: "📘" },
  { title: "POST STUDY WORK", desc: "Graduate Route visa guidance after course completion.", icon: "💼" },

  { title: "PROFILE EVALUATION", desc: "Detailed profile review by expert counsellors.", icon: "🔍" },
  { title: "DEDICATED COUNSELLOR", desc: "One dedicated counsellor from start to end.", icon: "📞" },
  { title: "PRE-DEPARTURE SUPPORT", desc: "Travel, accommodation, and briefing support.", icon: "✈️" },

  { title: "HIGH SUCCESS RATE", desc: "Proven record of visa & admission success.", icon: "⭐" },
  { title: "TRANSPARENT PROCESS", desc: "Clear timelines with no false promises.", icon: "✅" },
  { title: "COURSE SHORTLISTING", desc: "Career-focused course and university shortlisting.", icon: "📑" },
];

const PAGE_SIZE = 3;
const TOTAL_PAGES = Math.ceil(DATA.length / PAGE_SIZE);

export default function UkWhyVJCSlider() {
  const [page, setPage] = useState(0);

  const nextPage = () => {
    setPage((prev) => (prev + 1) % TOTAL_PAGES);
  };

  useEffect(() => {
    const timer = setTimeout(nextPage, 7000);
    return () => clearTimeout(timer);
  }, [page]);

  return (
    <section className="w-full bg-white pt-0 pb-24 -mt-6 md:-mt-10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* HEADING */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-center mb-8 md:mb-20">
          Why Choose <span className="text-orange-500">VJC Overseas</span> for Studying in the{" "}
          <span className="text-blue-600">UK</span>?
        </h2>

        {/* SLIDER */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${page * 100}%)` }}
          >
            {Array.from({ length: TOTAL_PAGES }).map((_, pageIndex) => (
              <div
                key={pageIndex}
                className="min-w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
                           gap-6 md:gap-24 px-2 sm:px-4 md:px-12"
              >
                {DATA.slice(
                  pageIndex * PAGE_SIZE,
                  pageIndex * PAGE_SIZE + PAGE_SIZE
                ).map((item, i) => (
                  <div
                    key={i}
                    className="border-2 border-orange-300 rounded-3xl md:rounded-[40px]
                               px-6 py-10 sm:px-8 sm:py-12 md:px-12 md:py-20
                               text-center bg-white"
                  >
                    <div className="text-3xl md:text-4xl mb-4 md:mb-8 text-orange-500">
                      {item.icon}
                    </div>

                    <h3 className="text-sm sm:text-base md:text-lg font-serif font-semibold mb-4 md:mb-6 uppercase">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed text-sm">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* ARROW (DESKTOP ONLY – unchanged) */}
          <button
            onClick={nextPage}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2
                       w-12 h-12 rounded-full bg-gray-600 text-white
                       items-center justify-center
                       hover:bg-orange-500 transition z-20"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
