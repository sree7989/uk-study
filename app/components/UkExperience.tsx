"use client";

export default function UkExperience() {
  return (
    <section className="w-full bg-white pt-8 pb-20 -mt-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADING */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-gray-900 leading-snug mb-10 text-center md:text-left">
          Building <span className="text-blue-700">Global Careers</span> Through UK Education
          <br />
          <span className="text-orange-500 text-xl sm:text-2xl md:text-3xl">
            with VJC Overseas
          </span>
        </h2>

        {/* IMAGE + CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-start">

          {/* LEFT – IMAGE */}
          <div className="relative md:-ml-12">
            <div className="h-[260px] sm:h-[320px] md:h-[420px] w-full overflow-hidden rounded-3xl md:rounded-r-[90px] shadow-xl">
              <img
                src="/study-uk.jpg"
                alt="Study in UK"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT – CONTENT */}
          <div className="text-[15px] sm:text-[16px] md:text-[17px] text-gray-700 leading-relaxed space-y-6 max-w-xl mx-auto md:mx-0 text-center md:text-left">
            <p>
              The United Kingdom is among the world’s most trusted education
              destinations, offering globally respected degrees, innovative
              teaching approaches, and an academically rich environment for
              international students.
            </p>

            <p>
              With shorter degree durations, students graduate faster while
              saving on tuition costs. UK universities emphasise practical
              learning, research excellence, and industry collaboration — all of
              which contribute to strong global employability.
            </p>

            <p>
              At <strong>VJC Overseas</strong>, we design your UK education
              journey with clarity and confidence. From personalised counselling
              and university selection to visa assistance and pre-departure
              support, we ensure every step moves you closer to a successful
              global career.
            </p>

            {/* CTA BUTTON */}
            <div className="pt-4 flex justify-center md:justify-start">
              <button
                data-apply
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-blue-700 ring-1 ring-blue-200 hover:ring-blue-400 transition-all"
              >
                Talk to an Expert →
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
