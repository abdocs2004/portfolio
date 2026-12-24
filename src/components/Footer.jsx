"use client";

import Link from "next/link";
import { nav, site } from "../data/site";
import { useLanguage } from "../context/LanguageContext";
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./icons/UiIcons";

const links = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsappIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-white/10 mt-24">
      <div className="container-x py-16 md:py-20 grid gap-12 md:grid-cols-3">
        <div>
          <div className="font-display font-bold text-lg mb-3" dir="ltr">
            <span className="block text-start">
              Abdelrahman<span className="text-accent">.</span>
            </span>
          </div>
          <p className="text-muted text-sm max-w-xs leading-relaxed">{t.footer.blurb}</p>
        </div>

        <div>
          <div className="eyebrow mb-4">{t.footer.navigate}</div>
          <ul className="flex flex-col gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-text transition-colors">
                  {t.nav[item.href]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-4">{t.footer.connect}</div>
          <div className="flex items-center gap-4">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="text-muted hover:text-accent transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </span>
        <span className="font-mono">{t.footer.built}</span>
      </div>
    </footer>
  );
}
