"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Moon, Sun, List, X } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "next-themes";

const IconButton = ({
  onClick,
  children,
  title,
}: {
  onClick: () => void;
  children: React.ReactNode;
  title: string;
}) => (
  <button
    onClick={onClick}
    title={title}
    aria-label={title}
    className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:scale-[0.98]"
  >
    {children}
  </button>
);

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Section anchors only exist on the home page; elsewhere they lead back to it.
  const navLinks = [
    { href: "/#skills", label: t("nav.skills") },
    { href: "/#projects", label: t("nav.projects") },
    { href: "/#testimonials", label: t("nav.testimonials") },
    { href: "/#blog", label: t("nav.blog") },
    { href: "/#contact", label: t("nav.contact") },
  ];

  const isDark = resolvedTheme === "dark";
  const languageTitle =
    language === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh";
  const themeTitle = isDark ? "Switch to light mode" : "Switch to dark mode";

  const controls = (
    <>
      <IconButton
        onClick={() => setLanguage(language === "en" ? "vi" : "en")}
        title={languageTitle}
      >
        <Globe size={18} weight="bold" />
      </IconButton>
      {mounted && (
        <IconButton
          onClick={() => setTheme(isDark ? "light" : "dark")}
          title={themeTitle}
        >
          {isDark ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
        </IconButton>
      )}
    </>
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        isScrolled || isMobileMenuOpen
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="font-heading text-xl tracking-tight text-foreground"
        >
          Viet Dev
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1 md:flex">{controls}</div>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-accent md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="absolute left-0 top-full h-[calc(100dvh-4rem)] w-full border-t border-border bg-background md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT_EXPO } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
          >
            <nav className="container mx-auto flex flex-col px-4 pt-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="border-b border-border py-4 font-heading text-2xl text-foreground"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="container mx-auto mt-6 flex items-center gap-1 px-4">
              {controls}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
