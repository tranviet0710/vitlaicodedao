'use client'

import { motion } from 'framer-motion';
import { Brain, Browser, HardDrives, TreeStructure, type Icon } from '@phosphor-icons/react';

import SectionHeader from '@/components/SectionHeader';
import { cn } from '@/lib/utils';
import { fadeUp, revealOnScroll, stagger } from '@/lib/motion';
import { useLanguage } from '@/contexts/LanguageContext';

type Accent = 'blue' | 'green' | 'yellow' | 'red';

const accentClasses: Record<Accent, string> = {
  blue: 'bg-pastel-blue text-pastel-blue-foreground',
  green: 'bg-pastel-green text-pastel-green-foreground',
  yellow: 'bg-pastel-yellow text-pastel-yellow-foreground',
  red: 'bg-pastel-red text-pastel-red-foreground',
};

const SkillCard = ({
  category,
  skills,
  icon: IconComponent,
  accent,
  className,
}: {
  category: string;
  skills: string[];
  icon: Icon;
  accent: Accent;
  className?: string;
}) => (
  <motion.div
    variants={fadeUp}
    className={cn('card-minimal card-hover flex flex-col p-6 md:p-8', className)}
  >
    <div className={cn('mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg', accentClasses[accent])}>
      <IconComponent size={20} weight="bold" />
    </div>
    <h3 className="mb-5 text-2xl text-foreground">{category}</h3>
    <ul className="mt-auto flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
        >
          {skill}
        </li>
      ))}
    </ul>
  </motion.div>
);

const Skills = () => {
  const { t } = useLanguage();

  // Asymmetric bento: wide / narrow on the first row, narrow / wide on the second.
  const categories: {
    name: string;
    skills: string[];
    icon: Icon;
    accent: Accent;
    span: string;
  }[] = [
    {
      name: t("skills.cat.architecture"),
      skills: ["Microservices", "Event-Driven Design", "Domain-Driven Design (DDD)", "Serverless", "System Design"],
      icon: TreeStructure,
      accent: 'blue',
      span: 'md:col-span-4',
    },
    {
      name: t("skills.cat.backend"),
      skills: ["Node.js", "Go", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS"],
      icon: HardDrives,
      accent: 'green',
      span: 'md:col-span-2',
    },
    {
      name: t("skills.cat.frontend"),
      skills: ["React", "Next.js", "TypeScript", "Performance Tuning", "State Management"],
      icon: Browser,
      accent: 'yellow',
      span: 'md:col-span-2',
    },
    {
      name: t("skills.cat.ai"),
      skills: ["RAG Pipelines", "Vector Databases", "LangChain", "ETL Processes", "Python"],
      icon: Brain,
      accent: 'red',
      span: 'md:col-span-4',
    },
  ];

  return (
    <section id="skills" className="border-t border-border py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <SectionHeader
          eyebrow={t("skills.capabilities")}
          title={t("skills.techRadar")}
          description={t("skills.techRadarDesc")}
        />

        <motion.div
          {...revealOnScroll}
          variants={stagger}
          className="grid grid-cols-1 gap-4 md:grid-cols-6"
        >
          {categories.map((cat) => (
            <SkillCard
              key={cat.name}
              category={cat.name}
              skills={cat.skills}
              icon={cat.icon}
              accent={cat.accent}
              className={cat.span}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
