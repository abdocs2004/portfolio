"use client";

import { useEffect } from "react";

// The exit is pure CSS (done in ~1.1s, never blocks clicks, works without JS).
export default function Preloader() {
  useEffect(() => {
    // After the first load, page-entry animations no longer wait for the preloader.
    const timer = setTimeout(() => document.documentElement.classList.add("booted"), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="w-64 font-mono text-xs" dir="ltr">
        <p className="text-muted">
          <span className="text-accent2">~/portfolio</span> $ npm run dev
        </p>
        <p className="preloader-line mt-2 text-text">✓ compiled successfully</p>
        <div className="mt-4 h-px bg-white/10">
          <div className="preloader-bar h-full bg-accent" />
        </div>
      </div>
    </div>
  );
}
