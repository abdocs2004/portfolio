"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import BigWord from "./BigWord";
import { useLanguage } from "../context/LanguageContext";
import { ArrowRightIcon } from "./icons/UiIcons";

export default function ContactCTA() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      <BigWord className="-top-10 md:-top-20 left-1/2 -translate-x-1/2">CONTACT</BigWord>
      <Reveal className="card contact-cta relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none cta-glow" />
        <div className="relative">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{t.cta.title}</h2>
          <p className="text-muted max-w-xl mx-auto mb-8 leading-relaxed">{t.cta.text}</p>
          <Link href="/contact" className="btn btn-primary">
            {t.cta.button} <ArrowRightIcon size={18} className="rtl:rotate-180" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
