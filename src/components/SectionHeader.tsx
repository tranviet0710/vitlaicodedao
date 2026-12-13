"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion";

/** Eyebrow label + serif heading + muted description, shared by every section. */
const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) => (
  <motion.div
    {...revealOnScroll}
    variants={stagger}
    className={cn(
      "mb-12 md:mb-16 max-w-2xl",
      align === "center" && "mx-auto text-center",
      className,
    )}
  >
    {eyebrow && (
      <motion.p variants={fadeUp} className="eyebrow mb-4">
        {eyebrow}
      </motion.p>
    )}
    <motion.div variants={fadeUp}>
      <Heading className="text-4xl md:text-5xl text-foreground">{title}</Heading>
    </motion.div>
    {description && (
      <motion.p
        variants={fadeUp}
        className="mt-5 text-base md:text-lg leading-relaxed text-muted-foreground"
      >
        {description}
      </motion.p>
    )}
  </motion.div>
);

export default SectionHeader;
