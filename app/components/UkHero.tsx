"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UkHero() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    experience: "",
    education: "",
    email: "",
    phone: "",
    message: "",
     resume: null as File | null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const data = new FormData();
  data.append("name", formData.name);
  data.append("age", formData.age);
  data.append("experience", formData.experience);
  data.append("education", formData.education);
  data.append("email", formData.email);
  data.append("phone", formData.phone);
  data.append("message", formData.message);

  if (formData.resume) {
    data.append("resume", formData.resume);
  }

  const res = await fetch("/api/assessment", {
    method: "POST",
    body: data,
  });

  if (res.ok) {
    router.push("/study-in-uk-2026/thankyou");
  } else {
    alert("Something went wrong. Try again.");
  }
};


  return (
    <section className="bg-gradient-to-br from-[#f8fafc] to-[#eef2f7] px-4 sm:px-6 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

        {/* LEFT CONTENT */}
        <div className="pt-2 text-center lg:text-left">
          <span className="inline-block mb-4 px-4 py-2 sm:px-5 sm:py-2 rounded-full bg-orange-100 text-orange-700 text-xs sm:text-sm font-semibold">
            UK STUDY • 2026 INTAKE
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Study in the UK
            <br />
            <span className="text-orange-600">Build a Global Career</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-gray-700 max-w-xl mx-auto lg:mx-0">
            World-class education, global exposure, and post-study work
            opportunities. Start with a quick eligibility check before you apply.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-800 text-sm sm:text-base">
            <div>✔ High visa success rate</div>
            <div>✔ Career-focused counselling</div>
            <div>✔ 2 years post-study work route</div>
            <div>✔ Trusted UK university partners</div>
          </div>

          <div className="mt-5 text-xs sm:text-sm text-gray-600">
            Trusted by 6,000+ students • UK specialists since 2009
          </div>

          {/* NEW INFO BLOCKS */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto lg:mx-0">
            <div className="rounded-2xl bg-white/80 border p-4">
              <div className="text-orange-600 text-xl font-bold">🎓 120+</div>
              <div className="text-sm text-gray-700 mt-1">
                UK Universities & Colleges
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 border p-4">
              <div className="text-orange-600 text-xl font-bold">💼 2 Years</div>
              <div className="text-sm text-gray-700 mt-1">
                Graduate Route (PSW)
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 border p-4">
              <div className="text-orange-600 text-xl font-bold">💰 £10,000</div>
              <div className="text-sm text-gray-700 mt-1">
                Scholarships Available
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 border p-4">
              <div className="text-orange-600 text-xl font-bold">⏱ 3–8 Weeks</div>
              <div className="text-sm text-gray-700 mt-1">
                Average Visa Processing
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form
          id="uk-apply-form"
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-5 sm:p-7 scroll-mt-24 w-full"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center">
            Quick UK Eligibility Check
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 text-sm"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 text-sm"
              >
                <option value="">Age</option>
                <option>18–22</option>
                <option>23–26</option>
                <option>27–30</option>
                <option>30+</option>
              </select>

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 text-sm"
              >
                <option value="">Experience</option>
                <option>Fresher</option>
                <option>0–1 Year</option>
                <option>1–3 Years</option>
                <option>3+ Years</option>
              </select>
            </div>

            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 text-sm"
            >
              <option value="">Highest Education</option>
              <option>Intermediate</option>
              <option>Bachelor’s Degree</option>
              <option>Master’s Degree</option>
              <option>Other</option>
            </select>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 text-sm"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 text-sm"
            />

            <textarea
            
              name="message"
              rows={2}
              placeholder="Preferred course or intake (optional)"
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 text-sm resize-none"
            />
            <p className="text-xs font-medium text-gray-700">Upload Resume</p>

<label className="inline-block cursor-pointer">
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    className="hidden"
    onChange={(e) => {
      const file = e.target.files?.[0] || null;
      setFormData({ ...formData, resume: file });
    }}
  />
  <span className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
    Choose File
  </span>
</label>

{formData.resume && (
  <p className="text-[11px] text-green-600">
    Selected: {formData.resume.name}
  </p>
)}

          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-orange-500 py-4 text-white text-base sm:text-lg font-semibold"
          >
            Get Free UK Eligibility Report →
          </button>
        </form>
      </div>
    </section>
  );
}
