"use client";

export default function UkFinalCTA() {

  return (
    <section
      className="w-full pt-12 pb-8"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* GLASS CARD */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center
                     rounded-[28px] p-10"
          style={{
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
          }}
        >
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900">
              Global Exposure
            </h2>

            <h3 className="mt-3 text-lg font-semibold text-gray-800">
              World-Class Universities
            </h3>

            <p className="mt-4 text-gray-700 leading-relaxed max-w-lg">
              The UK is home to some of the world’s most prestigious universities,
              offering cutting-edge research, global recognition, and unmatched
              academic excellence.
            </p>

            <button
              data-apply
              className="mt-8 px-12 py-3.5 rounded-full bg-orange-500 text-white
                         font-semibold text-base hover:bg-orange-600 transition"
            >
              Apply Now
            </button>

            <p className="mt-3 text-xs text-gray-500">
              No spam. Only expert UK guidance.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1200"
              alt="UK University"
              className="rounded-2xl shadow-lg max-w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
