"use client";

export default function UkWhyUK() {

  const scrollToForm = () => {
    const form = document.getElementById("uk-hero-form");
    if (!form) return;

    const yOffset = -80; // 👈 adjust if navbar height changes
    const y =
      form.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
   <section className="w-full bg-white pt-0 pb-24 -mt-6 md:-mt-10">

      {/* 👆 heading paina space inka reduce */}

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl md:text-[44px] font-serif font-medium leading-snug
               bg-gradient-to-r from-slate-900 via-blue-800 to-blue-500
               bg-clip-text text-transparent">
  Why Students Choose the UK
</h2>


          <p className="mt-2 text-lg text-slate-500">
            Not just for education — but for long-term global career value.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT – EXPLANATION */}
          <div className="space-y-7 text-[16.5px] text-slate-700 leading-relaxed">
            <p>
              The United Kingdom has built a reputation as one of the most
              reliable education systems in the world. UK universities focus on
              practical learning, independent thinking, and industry relevance —
              preparing students for real careers, not just degrees.
            </p>

            <p>
              With shorter course durations and globally recognised
              qualifications, students gain a faster return on investment while
              entering the international job market with confidence.
            </p>

            <p>
              Studying in the UK also means exposure to a multicultural
              environment, strong academic support, and post-study work
              opportunities that help graduates transition smoothly into global
              careers.
            </p>

            {/* APPLY NOW BUTTON */}
            <button
  data-apply
  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white bg-orange-500 px-8 py-3 rounded-full hover:bg-orange-600 transition"
>
  Apply Now →
</button>

          </div>

          {/* RIGHT – REASONS */}
          <div className="space-y-6">
            <Reason title="Shorter Degree Duration">
              Most UK programs are shorter, helping students save time and
              tuition costs.
            </Reason>

            <Reason title="Post-Study Work Opportunities">
              Eligible graduates can stay back and work in the UK after
              completing their studies.
            </Reason>

            <Reason title="Globally Respected Qualifications">
              UK degrees are recognised and valued worldwide by employers and
              institutions.
            </Reason>

            <Reason title="Industry-Focused Curriculum">
              Courses are designed with practical exposure and real-world
              relevance.
            </Reason>

            <Reason title="Multicultural Exposure">
              Study alongside students from across the globe and build
              international networks.
            </Reason>
          </div>

        </div>
      </div>
    </section>
  );
}

/* SMALL COMPONENT */

function Reason({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group border-l-2 border-slate-300 pl-6 transition-all hover:border-slate-800">
      <h3 className="text-lg font-semibold text-slate-800 mb-1">
        {title}
      </h3>
      <p className="text-slate-600 text-[15px] leading-relaxed">
        {children}
      </p>
    </div>
  );
}
