"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Marquee() {
  const { t } = useLanguage();
  // Two identical halves, each repeated so it stays wider than large screens.
  const half = [...t.marquee, ...t.marquee];

  return (
    <div className="marquee" dir="ltr">
      <p className="sr-only">{t.marquee.join(", ")}</p>
      <div className="marquee-ribbon" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {half.map((item, i) => (
                <li key={`${item}-${i}`} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                  <bdi>{item}</bdi>
                  <span>•</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
