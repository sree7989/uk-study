"use client";

export default function UkScholarships() {
  return (
    // 🔽 TOP GAP REDUCED HERE
   <section className="w-full bg-white pt-0 pb-24 -mt-6 md:-mt-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADING ================= */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
            <span className="text-[#0B5ED7]">
              Scholarships & Financial Support
            </span>{" "}
            <span className="text-[#F97316]">
              for UK Study
            </span>
          </h2>

          {/* 🔽 spacing tuned */}
          <p className="mt-2 text-[17px] text-gray-600 max-w-3xl mx-auto">
            Financial planning is a key part of studying abroad. With the right
            guidance, students can access multiple funding options that make UK
            education more affordable.
          </p>

          <div className="w-12 h-[3px] bg-orange-500 mx-auto mt-4"></div>
        </div>

        {/* ================= TOP CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <ScholarCard
            icon="🎓"
            title="Academic Excellence Awards"
            desc="Offered to students with strong academic records and consistent performance."
          />
          <ScholarCard
            icon="💼"
            title="Financial Assistance & Bursaries"
            desc="Support provided by universities and external bodies to reduce study costs."
          />
          <ScholarCard
            icon="🌍"
            title="International & Regional Funding"
            desc="Scholarships available for Indian and international students."
          />
        </div>

        {/* ================= APPLY PROCESS ================= */}
        <div className="mt-20">
          <div className="grid md:grid-cols-2 gap-20 items-start">

            {/* LEFT CONTENT */}
            <div>
              <h3 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-6">
                How to Apply for{" "}
                <span className="text-[#F97316]">
                  UK Scholarships
                </span>
              </h3>

              <p className="text-gray-600 text-[17px] max-w-xl mb-12">
                A successful scholarship application depends on precision,
                timing, and how well your academic story is presented.
              </p>

              <div className="relative border-l-2 border-orange-200 pl-10 space-y-10">
                <ApplyStep
                  number="01"
                  title="Scholarship Discovery"
                  desc="Relevant scholarships are identified based on your course, university, and academic profile."
                />
                <ApplyStep
                  number="02"
                  title="Eligibility Screening"
                  desc="Academic scores, IELTS results, and background are carefully assessed."
                />
                <ApplyStep
                  number="03"
                  title="Application Structuring"
                  desc="SOPs, LORs, transcripts, and financial documents are professionally prepared."
                />
                <ApplyStep
                  number="04"
                  title="Submission & Tracking"
                  desc="Applications are submitted before deadlines and tracked until final outcomes."
                />
              </div>
            </div>

            {/* RIGHT INFOGRAPHIC */}
            <div className="relative flex justify-center">
              <div className="sticky top-24">
                <div className="w-[360px] h-[560px] rounded-3xl shadow-2xl
                  bg-gradient-to-br from-orange-100 via-orange-50 to-blue-100
                  px-6 py-5 relative overflow-hidden">

                  <div className="text-center mb-4">
                    <h4 className="text-orange-600 text-sm font-semibold tracking-wide">
                      HOW TO APPLY FOR
                    </h4>
                    <h3 className="text-2xl font-serif font-bold text-gray-900">
                      UK SCHOLARSHIPS
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 px-4">
                      Follow these simple steps for a smooth and successful scholarship application process.
                    </p>
                  </div>

                  <div className="absolute left-1/2 top-[110px] bottom-[30px] w-[2px] bg-orange-400"></div>

                  <ShotStep side="left" step="1" icon="🔍" title="Research Opportunities" desc="Identify scholarships available for your course, university, and profile." />
                  <ShotStep side="right" step="2" icon="✔️" title="Check Eligibility" desc="Match your academic qualifications, financial and language scores." />
                  <ShotStep side="left" step="3" icon="📄" title="Prepare Documents" desc="Gather SOPs, LORs, transcripts, test scores, and financial proof." />
                  <ShotStep side="right" step="4" icon="🚀" title="Submit Application" desc="Apply through university or official scholarship portal within deadlines." />

                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= RIGHT INFO STEP ================= */

function ShotStep({ side, step, icon, title, desc }: any) {
  return (
    <div className={`relative flex ${side === "left" ? "justify-start" : "justify-end"} mb-6`}>
      <div className="w-[72%] bg-white rounded-2xl shadow-md p-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-semibold">
            {step}
          </span>
          <span className="text-base">{icon}</span>
          <h5 className="font-semibold text-gray-900 text-sm">{title}</h5>
        </div>
        <p className="text-xs text-gray-600 leading-snug">{desc}</p>
      </div>
    </div>
  );
}

/* ================= UNCHANGED ================= */

function ScholarCard({ icon, title, desc }: any) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

function ApplyStep({ number, title, desc }: any) {
  return (
    <div className="flex gap-6 items-start">
      <div className="text-orange-500 font-semibold text-lg">{number}</div>
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-gray-600 max-w-md">{desc}</p>
      </div>
    </div>
  );
}
