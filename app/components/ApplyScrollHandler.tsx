"use client";

import { useEffect } from "react";

export default function ApplyScrollHandler() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-apply]");
      if (!target) return;

      const form = document.getElementById("uk-apply-form");
      if (!form) return;

      e.preventDefault();

      const y =
        form.getBoundingClientRect().top + window.pageYOffset - 80;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
