"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  created_at: string;
}

const getReadTime = (excerpt: string) =>
  Math.max(1, Math.ceil(excerpt.split(" ").length / 200));

const BlogRow = ({ post }: { post: Blog }) => {
  const { t, language } = useLanguage();
  const date = new Date(post.created_at).toLocaleDateString(
    language === "vi" ? "vi-VN" : "en-US",
    { year: "numeric", month: "short", day: "numeric" },
  );

  return (
    <motion.li variants={fadeUp} className="border-b border-border">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid grid-cols-1 gap-3 py-8 md:grid-cols-[10rem_1fr_auto] md:gap-8"
      >
        <div className="font-mono text-xs text-muted-foreground md:pt-2">
          <time dateTime={post.created_at}>{date}</time>
          <span className="mx-2 md:hidden">·</span>
          <span className="md:mt-1 md:block">
            {getReadTime(post.excerpt)} {t("blog.readTime")}
          </span>
        </div>
        <div>
          <h3 className="text-2xl text-foreground transition-colors md:text-3xl">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
        <ArrowUpRight
          size={20}
          weight="bold"
          className="hidden text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground md:block md:mt-2"
        />
      </Link>
    </motion.li>
  );
};

/** Seeded from the server so the posts (and their links) are in the HTML. */
const Blog = ({ initialBlogs = [] }: { initialBlogs?: Blog[] }) => {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [loading, setLoading] = useState(initialBlogs.length === 0);
  const { t } = useLanguage();

  useEffect(() => {
    if (initialBlogs.length > 0) return;

    const fetchBlogs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("blogs")
        .select("id, title, slug, excerpt, cover_image, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) {
        console.error("Error fetching blogs:", error);
      } else {
        setBlogs(data || []);
      }
      setLoading(false);
    };

    fetchBlogs();
  }, [initialBlogs.length]);

  return (
    <section id="blog" className="border-t border-border py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={t("nav.blog")}
            title={
              <>
                {t("blog.title")}{" "}
                <span className="italic">{t("blog.titleHighlight")}</span>
              </>
            }
            description={t("blog.description")}
          />
          <Link href="/blogs" className="mb-12 hidden md:mb-16 md:block">
            <Button variant="outline">
              {t("blog.viewAll")}
              <ArrowRight weight="bold" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="border-t border-border">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border-b border-border py-8">
                <div className="h-16 animate-pulse rounded-md bg-muted" />
              </div>
            ))}
          </div>
        ) : (
          <motion.ul
            {...revealOnScroll}
            variants={stagger}
            className="border-t border-border"
          >
            {blogs.map((post) => (
              <BlogRow key={post.id} post={post} />
            ))}
          </motion.ul>
        )}

        <Link href="/blogs" className="mt-8 block md:hidden">
          <Button variant="outline" className="w-full">
            {t("blog.viewAll")}
            <ArrowRight weight="bold" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Blog;
