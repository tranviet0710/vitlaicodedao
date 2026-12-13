"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  category: string;
  demo_url: string | null;
  github_url: string | null;
  tech_stack: string[] | null;
  content: string | null;
}

const PLACEHOLDER_IMAGE =
  "https://placehold.co/1200x800/F7F6F3/787774?text=Case+Study";

const ProjectCard = ({
  project,
  featured = false,
  className,
}: {
  project: Project;
  featured?: boolean;
  className?: string;
}) => {
  const { t } = useLanguage();

  // Extract impact/metrics from content if available
  const getImpactPreview = (content: string) => {
    const impactMatch = content.match(/### The Impact\n([\s\S]*?)(?:$|###)/);
    if (impactMatch) {
      const impacts = impactMatch[1]
        .split('\n')
        .filter(line => line.trim().startsWith('-'))
        .slice(0, 2)
        .map(line => line.replace(/^-\s*(\*\*.*?\*\*:)?\s*/, ''));
      return impacts;
    }
    return [];
  };

  const impacts = project.content ? getImpactPreview(project.content) : [];

  return (
    <motion.a
      href={`/project/${project.slug}`}
      variants={fadeUp}
      className={cn(
        "group card-minimal card-hover flex h-full flex-col overflow-hidden",
        featured && "md:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border bg-muted",
          featured && "md:aspect-auto md:w-3/5 md:border-b-0 md:border-r",
        )}
      >
        <img
          src={project.thumbnail || PLACEHOLDER_IMAGE}
          alt={project.title}
          loading="lazy"
          className="img-muted h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
        />
      </div>

      <div className={cn("flex flex-grow flex-col p-6", featured && "md:w-2/5 md:p-10")}>
        <span className="eyebrow mb-3">{project.category}</span>
        <h3
          className={cn(
            "mb-3 text-foreground",
            featured ? "text-3xl md:text-4xl" : "text-2xl",
          )}
        >
          {project.title}
        </h3>

        <p
          className={cn(
            "mb-6 text-sm leading-relaxed text-muted-foreground",
            featured ? "line-clamp-4" : "line-clamp-2",
          )}
        >
          {project.description}
        </p>

        {featured && impacts.length > 0 && (
          <div className="mb-6 border-l border-border pl-4">
            <p className="eyebrow mb-2">{t("project.keyImpact")}</p>
            <ul className="space-y-1.5">
              {impacts.map((impact, i) => (
                <li key={i} className="text-sm text-foreground">
                  {impact}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto">
          {project.tech_stack && (
            <div className="mb-6 flex flex-wrap gap-1.5">
              {project.tech_stack.slice(0, featured ? 6 : 3).map((tech) => (
                <span key={tech} className="tag tag-neutral">
                  {tech}
                </span>
              ))}
            </div>
          )}

          <span className="inline-flex items-center gap-1.5 text-sm text-foreground">
            {t("project.readCaseStudy")}
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </motion.a>
  );
};

/** Seeded from the server so the projects (and their links) are in the HTML. */
const Projects = ({ initialProjects = [] }: { initialProjects?: Project[] }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [loading, setLoading] = useState(initialProjects.length === 0);
  const { t } = useLanguage();

  useEffect(() => {
    if (initialProjects.length > 0) return;

    const fetchProjects = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(4);

      if (error) {
        console.error("Error fetching projects:", error);
      } else {
        setProjects(data || []);
      }
      setLoading(false);
    };

    fetchProjects();
  }, [initialProjects.length]);

  // Bento: the newest project spans the full row, the rest share the next one.
  const spanFor = (index: number) =>
    index === 0 ? "md:col-span-6" : "md:col-span-2";

  return (
    <section id="projects" className="border-t border-border py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={t("nav.projects")}
            title={
              <>
                {t("projects.title")}{" "}
                <span className="italic">{t("projects.titleHighlight")}</span>
              </>
            }
            description={t("projects.description")}
          />
          <a href="/projects" className="mb-12 hidden md:mb-16 md:block">
            <Button variant="outline">
              {t("projects.viewAll")}
              <ArrowRight weight="bold" />
            </Button>
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={cn("card-minimal h-80 animate-pulse bg-muted", spanFor(i))}
              />
            ))}
          </div>
        ) : (
          <motion.div
            {...revealOnScroll}
            variants={stagger}
            className="grid grid-cols-1 gap-4 md:grid-cols-6"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0}
                className={spanFor(index)}
              />
            ))}
          </motion.div>
        )}

        <a href="/projects" className="mt-8 block md:hidden">
          <Button variant="outline" className="w-full">
            {t("projects.viewAll")}
            <ArrowRight weight="bold" />
          </Button>
        </a>
      </div>
    </section>
  );
};

export default Projects;
