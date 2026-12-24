"use client";

import Image from "next/image";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import ContactCTA from "../ContactCTA";
import BigWord from "../BigWord";
import { useLanguage } from "../../context/LanguageContext";
import { localizeTraining } from "../../i18n/localize";
import { trainings } from "../../data/experience";

export default function AboutView() {
  const { lang, t } = useLanguage();

  return (
    <div className="container-x page-shell relative">
      <BigWord className="top-24 end-4">ABOUT</BigWord>
      <div className="about-hero grid md:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-20 items-start">
        <Reveal className="relative w-full max-w-sm">
          <div className="relative aspect-4/5 rounded-2xl overflow-hidden card">
            <Image
              src="/images/profile-photo.jpg"
              alt={t.hero.photoAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal className="eyebrow mb-5">{t.about.eyebrow}</Reveal>
          <Reveal delay={80}>
            <h1 className="font-display font-bold text-3xl md:text-4xl mb-6 leading-tight">{t.about.title}</h1>
          </Reveal>
          <Reveal delay={140} className="space-y-4 text-muted leading-relaxed text-base md:text-lg">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>

      <SectionHeading number="01" label={t.about.trainingLabel} title={t.about.trainingTitle} />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {trainings.map((source, i) => {
          const item = localizeTraining(source, i, lang);
          return (
            <Reveal key={source.title} delay={(i % 2) * 80} className="card card-hover about-training-card">
              <h3 className="font-display font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-accent text-sm font-medium mb-2">{item.subtitle}</p>
              <p className="text-muted text-sm leading-relaxed">{item.description}</p>
            </Reveal>
          );
        })}
      </div>

      <div className="about-cta">
        <ContactCTA />
      </div>
    </div>
  );
}
