'use client'

import { motion } from "framer-motion";
import {
  ArrowRight,
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/motion";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { href: "https://github.com/tranviet0710", icon: GithubLogo, label: "GitHub" },
  { href: "https://linkedin.com/in/tranviet0710", icon: LinkedinLogo, label: "LinkedIn" },
  { href: "mailto:vitlaicodedao@gmail.com", icon: EnvelopeSimple, label: "Email" },
];

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden"
    >
      {/* Depth without noise: a faint line grid and a warm light spot */}
      <div aria-hidden className="pointer-events-none absolute inset-0 line-grid" />
      <div aria-hidden className="pointer-events-none absolute inset-0 ambient-spot" />

      <motion.div
        className="container relative mx-auto px-4 pb-24 pt-36 md:pt-40"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <div className="mx-auto max-w-4xl">
          <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-pastel-green-foreground opacity-40 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pastel-green-foreground" />
            </span>
            <span className="eyebrow">{t("project.softwareEngineer")}</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ letterSpacing: "-0.04em", lineHeight: 1.05 }}
          >
            {t("hero.greeting")}{" "}
            <span className="italic">{t("hero.name")}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-xl text-foreground md:text-2xl"
          >
            {t("hero.title")}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button size="lg" onClick={() => scrollTo("projects")}>
              {t("hero.viewProjects")}
              <ArrowRight weight="bold" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("contact")}>
              {t("hero.contactMe")}
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-16 flex items-center gap-6 border-t border-border pt-6"
          >
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon size={18} weight="bold" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
