"use client";

import Reveal from "../Reveal";
import BigWord from "../BigWord";
import { useLanguage } from "../../context/LanguageContext";
import { site } from "../../data/site";
import {
  MailIcon, PhoneIcon, WhatsappIcon, GithubIcon, LinkedinIcon, MostaqlIcon, ArrowRightIcon,
} from "../icons/UiIcons";

const methods = [
  { id: "email", value: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  { id: "phone", value: site.phone, href: `tel:${site.phone}`, Icon: PhoneIcon },
  { id: "whatsapp", value: null, href: site.whatsapp, Icon: WhatsappIcon },
];

const socials = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
  { label: "Mostaql", href: site.mostaql, Icon: MostaqlIcon },
];

export default function ContactView() {
  const { t } = useLanguage();

  return (
    <div className="container-x page-shell relative">
      <BigWord className="top-24 end-4">CONTACT</BigWord>
      <div className="contact-intro max-w-2xl">
        <Reveal className="eyebrow mb-5">{t.contact.eyebrow}</Reveal>
        <Reveal delay={80}>
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-6 leading-tight">{t.contact.title}</h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="text-muted text-lg leading-relaxed">{t.contact.intro}</p>
        </Reveal>
      </div>

      <div className="contact-methods grid md:grid-cols-3 gap-6 lg:gap-8">
        {methods.map(({ id, value, href, Icon }, i) => (
          <Reveal key={id} delay={i * 70}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card card-hover contact-method-card flex flex-col gap-5 h-full group"
            >
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                <Icon size={20} />
              </div>
              <div>
                <div className="text-xs text-muted mb-1">{t.contact[id]}</div>
                <div className="font-semibold flex items-center gap-1.5 group-hover:text-accent transition-colors">
                  <bdi className="break-all">{value ?? t.contact.chat}</bdi>
                  <ArrowRightIcon size={14} className="shrink-0 rtl:rotate-180" />
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="contact-socials">
        <div className="eyebrow mb-4">{t.contact.also}</div>
        <div className="flex flex-wrap gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 card card-hover contact-social-link"
            >
              <Icon size={18} /> <span className="text-sm font-medium">{label}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
