"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowSquareOut,
  ArrowUpRight,
  GithubLogo,
  MagnifyingGlass,
} from "@phosphor-icons/react";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { fadeUp, stagger } from "@/lib/motion";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  image?: string | null;
  category: string;
  demo_url: string | null;
  github_url: string | null;
  tech_stack: string[] | null;
  created_at: string;
}

const PLACEHOLDER_IMAGE =
  "https://placehold.co/1200x800/F7F6F3/787774?text=Project";

const ProjectCard = ({ project }: { project: Project }) => {
  const { t } = useLanguage();

  return (
    <motion.article
      variants={fadeUp}
      className="group card-minimal card-hover flex h-full flex-col overflow-hidden"
    >
      <Link
        href={`/project/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-muted"
      >
        <img
          src={project.thumbnail || project.image || PLACEHOLDER_IMAGE}
          alt={project.title}
          loading="lazy"
          className="img-muted h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-grow flex-col p-6">
        <span className="eyebrow mb-3">{project.category}</span>
        <Link href={`/project/${project.slug}`} className="mb-3 block">
          <h3 className="line-clamp-2 text-2xl text-foreground">{project.title}</h3>
        </Link>
        <p className="mb-6 line-clamp-3 flex-grow text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {project.tech_stack.slice(0, 4).map((tech) => (
              <span key={tech} className="tag tag-neutral">
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="tag tag-neutral">+{project.tech_stack.length - 4}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center gap-4 border-t border-border pt-4 text-sm">
          <Link
            href={`/project/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-foreground"
          >
            {t("project.readCaseStudy")}
            <ArrowUpRight size={14} weight="bold" />
          </Link>
          <div className="ml-auto flex items-center gap-1">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                title={t("projects.viewDemo")}
                aria-label={t("projects.viewDemo")}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <ArrowSquareOut size={16} weight="bold" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                title={t("projects.viewCode")}
                aria-label={t("projects.viewCode")}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <GithubLogo size={16} weight="bold" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsContent = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [categories, setCategories] = useState<string[]>(["All"]);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching projects:", error);
      } else {
        setProjects(data || []);
        setFilteredProjects(data || []);

        // Extract unique categories
        const uniqueCategories = [
          "All",
          ...new Set((data || []).map((p) => p.category).filter(Boolean)),
        ];
        setCategories(uniqueCategories);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (project) => project.category === selectedCategory
      );
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          project.tech_stack?.some((tech) =>
            tech.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
    }

    setFilteredProjects(filtered);
  }, [searchQuery, selectedCategory, projects]);

  const stats = [
    { value: `${projects.length}+`, label: t("stats.projects") },
    { value: `${Math.max(categories.length - 1, 0)}+`, label: t("stats.categories") },
    { value: "100K+", label: t("stats.linesOfCode") },
  ];

  const hasFilters = searchQuery !== "" || selectedCategory !== "All";

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="pointer-events-none absolute inset-0 ambient-spot" />
        <motion.div
          className="container relative mx-auto max-w-5xl px-4 pb-16 pt-32 md:pb-20 md:pt-40"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-4">
            {t("projectsPage.badge")}
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-3xl text-5xl text-foreground md:text-7xl" style={{ letterSpacing: "-0.04em" }}>
            {t("projectsPage.heroTitle")}{" "}
            <span className="italic">{t("projectsPage.heroTitleHighlight")}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t("projectsPage.heroDesc")}
          </motion.p>

          <motion.dl variants={fadeUp} className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="eyebrow">{stat.label}</dt>
                <dd className="mt-1 font-heading text-3xl text-foreground">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </section>

      {/* Filters + grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                    selectedCategory === category
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {category === "All" ? t("projectsPage.all") : category}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <MagnifyingGlass
                size={16}
                weight="bold"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="text"
                placeholder={t("projectsPage.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                aria-label={t("projectsPage.searchPlaceholder")}
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-minimal h-[440px] animate-pulse bg-muted" />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="card-minimal mx-auto max-w-xl px-8 py-16 text-center">
              <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <MagnifyingGlass size={22} weight="bold" />
              </div>
              <h3 className="mb-3 text-2xl text-foreground">{t("section.noProjects")}</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                {hasFilters ? t("projectsPage.tryAdjusting") : t("projectsPage.checkBack")}
              </p>
              {hasFilters && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                >
                  {t("projectsPage.clearFilters")}
                </Button>
              )}
            </div>
          ) : (
            <>
              <p className="mb-6 font-mono text-xs text-muted-foreground">
                {t("projectsPage.showing")} {filteredProjects.length}{" "}
                {filteredProjects.length !== 1 ? t("projectsPage.projects") : t("projectsPage.project")}
                {selectedCategory !== "All" && (
                  <>
                    {" "}
                    {t("projectsPage.in")} {selectedCategory}
                  </>
                )}
              </p>

              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                variants={stagger}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </motion.div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="card-minimal flex flex-col items-start gap-6 bg-muted p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="text-3xl text-foreground md:text-4xl">{t("section.haveProject")}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("section.haveProjectDesc")}
              </p>
            </div>
            <Link href="/#contact" className="shrink-0">
              <Button size="lg">{t("projectsPage.startProject")}</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsContent;
