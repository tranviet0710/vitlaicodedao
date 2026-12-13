'use client'

import {
  GithubLogo,
  LinkedinLogo,
  FacebookLogo,
  TelegramLogo,
  EnvelopeSimple,
  Heart,
} from "@phosphor-icons/react";

import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { href: "https://github.com/tranviet0710", icon: GithubLogo, label: "GitHub" },
    { href: "https://linkedin.com/in/tranviet0710", icon: LinkedinLogo, label: "LinkedIn" },
    { href: "https://facebook.com/tranviet0710", icon: FacebookLogo, label: "Facebook" },
    { href: "https://t.me/pikapika2101", icon: TelegramLogo, label: "Telegram" },
    { href: "mailto:vitlaicodedao@gmail.com", icon: EnvelopeSimple, label: "Email" },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-heading text-2xl tracking-tight text-foreground">
              Viet Dev
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t("footer.description")}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Icon size={18} weight="bold" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            {t("footer.madeWith")}
            <Heart size={12} weight="fill" className="text-pastel-red-foreground" aria-label="love" />
            {t("footer.copyright")} {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
