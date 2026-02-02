"use client";

import { useEffect, useState, useRef } from "react";

/* ===============================
   SLIDER DATA (UNCHANGED)
   =============================== */

const slides = [
  {
    title: "University of Manchester",
    ug: "£20,000 – £33,000 / year",
    pg: "£22,000 – £40,000 / year",
    desc:
      "Manchester is a global university with strong emphasis on research, innovation, and international engagement.",
    image: "/manchester.jpg",
  },
  {
    title: "University of Oxford",
    ug: "£26,770 – £38,010 / year",
    pg: "£24,000 – £45,000 / year",
    desc:
      "Oxford is one of the most prestigious universities in the world, known for academic excellence.",
    image: "/oxford.jpg",
  },
  {
    title: "University of Birmingham",
    ug: "£18,000 – £30,000 / year",
    pg: "£20,000 – £38,000 / year",
    desc:
      "A top UK university offering strong employability and global recognition.",
    image: "/birmingham.jpg",
  },
  {
    title: "University of Leeds",
    ug: "£19,000 – £32,000 / year",
    pg: "£21,000 – £36,000 / year",
    desc: "A leading research university with excellent student support.",
    image: "/leeds.jpg",
  },
  {
    title: "University of Nottingham",
    ug: "£18,500 – £31,000 / year",
    pg: "£20,000 – £35,000 / year",
    desc: "Known for innovation, research and global campuses.",
    image: "/nottingham.jpg",
  },
  {
    title: "University of Bristol",
    ug: "£21,000 – £34,000 / year",
    pg: "£23,000 – £38,000 / year",
    desc: "Top-ranked UK university with strong academic reputation.",
    image: "/bristol.jpg",
  },
  {
    title: "University of Sheffield",
    ug: "£17,000 – £29,000 / year",
    pg: "£19,000 – £33,000 / year",
    desc: "Excellent teaching quality and student satisfaction.",
    image: "/sheffield.jpg",
  },
  {
    title: "University of Glasgow",
    ug: "£19,000 – £31,000 / year",
    pg: "£21,000 – £36,000 / year",
    desc: "One of the oldest and most respected universities in the UK.",
    image: "/glasgow.jpg",
  },
  {
    title: "University of Warwick",
    ug: "£22,000 – £35,000 / year",
    pg: "£24,000 – £40,000 / year",
    desc: "Strong business, management and STEM programs.",
    image: "/warwick.jpg",
  },
  {
    title: "University of Exeter",
    ug: "£18,000 – £30,000 / year",
    pg: "£20,000 – £34,000 / year",
    desc: "Highly ranked for teaching and student experience.",
    image: "/exeter.jpg",
  },
];

export default function UkJourney() {
  const [active, setActive] = useState(0);
  const admissionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToAdmission = () => {
    admissionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* SLIDER SECTION */}
      <section className="w-full bg-white overflow-hidden pb-2 md:pb-4 -mt-4 md:-mt-6">

        {/* 🔥 pt-4 & md:pt-6 REMOVED */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-blue-900 mb-3 md:mb-4">
              Study in the UK – Your Global Journey Starts Here
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
              Explore top UK universities, world-class education, and career-focused
              programs with expert guidance from VJC Overseas.
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out min-h-[360px] md:min-h-[460px]"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="min-w-full grid grid-cols-1 md:grid-cols-2 items-stretch"
                >
                  <div
                    className="relative h-[240px] sm:h-[300px] md:h-[460px]"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "center",
                      clipPath:
                        "polygon(0 0, 88% 0, 100% 100%, 0 100%)",
                    }}
                  />

                  <div className="flex items-center bg-white px-4 sm:px-8 md:px-14 py-6 md:py-0">
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-4xl font-bold text-blue-900 mb-4 md:mb-6">
                        {slide.title}
                      </h3>
                      <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-1">
                        <strong>Undergraduate:</strong> {slide.ug}
                      </p>
                      <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 md:mb-6">
                        <strong>Postgraduate:</strong> {slide.pg}
                      </p>
                      <p className="text-sm sm:text-base text-gray-600 mb-6 md:mb-8 max-w-md">
                        {slide.desc}
                      </p>

                      <button
                        onClick={scrollToAdmission}
                        className="text-blue-700 font-semibold text-base md:text-lg flex items-center gap-2 hover:gap-4 transition-all"
                      >
                        Know More →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-3 mt-4 md:mt-8">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 w-2 md:h-3 md:w-3 rounded-full transition-all ${
                    i === active ? "bg-blue-700 scale-125" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <UkAdmissionProcess ref={admissionRef} />
    </>
  );
}

/* ===============================
   ADMISSION PROCESS (UNCHANGED)
   =============================== */

const UkAdmissionProcess = ({ ref }: any) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll<HTMLElement>(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = `${idx * 150}ms`;
            el.classList.remove("opacity-0", "translate-y-24");
            el.classList.add("opacity-100", "translate-y-0");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -120px 0px" }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const steps = [
    { title: "Research and Choose a Course", desc: "Identify the course that aligns with your interests and career goals.", icon: "🗂️" },
    { title: "Meet Entry Requirements", desc: "Academic qualifications (A-Levels, IB), English tests, portfolio, and recommendations.", icon: "🎓" },
    { title: "Application Submission", desc: "Apply via UCAS for UG or directly to the university for PG.", icon: "🧾" },
    { title: "Attend Interview (If Required)", desc: "Some universities may conduct interviews to assess suitability.", icon: "🏛️" },
    { title: "Receive and Accept Offer", desc: "Receive conditional or unconditional offer and confirm acceptance.", icon: "✔️" },
    { title: "Apply for Student Visa", desc: "Apply for visa after receiving CAS confirmation.", icon: "✈️" },
  ];

  return (
    <section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) ref.current = el;
      }}
      className="bg-white py-10 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="reveal opacity-0 translate-y-24 transition-all duration-1000 text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-900 mb-8 md:mb-12">
          Admission Process for UK University
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {steps.map((step, i) => (
            <div
              key={i}
              className="reveal opacity-0 translate-y-24 transition-all duration-1000
                         bg-white p-6 md:p-8 rounded-2xl
                         border border-orange-400 shadow-md
                         text-left"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-orange-100
                                flex items-center justify-center text-lg md:text-xl">
                  {step.icon}
                </div>

                <h3 className="text-lg md:text-xl font-semibold text-blue-900">
                  {step.title}
                </h3>
              </div>

              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
