"use client";

import UkHero from "../components/UkHero";
import UkExperience from "../components/UkExperience";
import UkJourney from "../components/UkJourney";
import UkWhyUK from "../components/UkWhyUK";
import UkScholarships from "../components/UkScholarships";
import UkWhyVJCSlider from "../components/UkWhyVJCSlider";
import UkTrustSection from "../components/UkTrustSection";
import UkFinalCTA from "../components/UkFinalCTA"; 

export default function StudyInUkPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <UkHero />
      <UkExperience />
      <UkJourney />
      <UkWhyUK />
      <UkScholarships />
      <UkWhyVJCSlider />
      <UkTrustSection />
      <UkFinalCTA />
    </main>
  );
}
