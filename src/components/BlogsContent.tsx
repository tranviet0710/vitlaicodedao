"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MagnifyingGlass, Notepad } from "@phosphor-icons/react";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fadeUp, stagger } from "@/lib/motion";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  created_at: string;
  updated_at: string;
}

const PLACEHOLDER_IMAGE =
  "https://placehold.co/1200x675/F7F6F3/787774?text=Blog+Post";

const getReadTime = (content: string) =>
  Math.max(1, Math.ceil(content.split(" ").length / 200));

const BlogCard = ({ post }: { post: Blog }) => {
  const { t, language } = useLanguage();
  const date = new Date(post.created_at).toLocaleDateString(
    language === "vi" ? "vi-VN" : "en-US",
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <motion.article
      variants={fadeUp}
      className="group card-minimal card-hover flex h-full flex-col overflow-hidden"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] overflow-hidden border-b border-border bg-muted"
      >
        <img
          src={post.cover_image || PLACEHOLDER_IMAGE}
          alt={post.title}
          loading="lazy"
          className="img-muted h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-grow flex-col p-6">
        <p className="mb-3 font-mono text-xs text-muted-foreground">
          <time dateTime={post.created_at}>{date}</time>
          <span className="mx-2">·</span>
          {getReadTime(post.content)} {t("blog.readTime")}
        </p>
        <Link href={`/blog/${post.slug}`} className="mb-3 block">
          <h3 className="line-clamp-2 text-2xl text-foreground">{post.title}</h3>
        </Link>
        <p className="mb-6 line-clamp-3 flex-grow text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 border-t border-border pt-4 text-sm text-foreground"
        >
          {t("blog.readMore")}
          <ArrowUpRight
            size={14}
            weight="bold"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </motion.article>
  );
};

/**
 * `initialBlogs` is fetched on the server so the post list (and the internal
 * links to each post) is present in the HTML. Fetching it in an effect meant
 * crawlers received an empty list and no links to any article.
 */
const BlogsContent = ({ initialBlogs = [] }: { initialBlogs?: Blog[] }) => {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>(initialBlogs);
  const [loading, setLoading] = useState(initialBlogs.length === 0);
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useLanguage();

  useEffect(() => {
    // Already seeded from the server; no need to re-fetch on mount.
    if (initialBlogs.length > 0) return;

    const fetchBlogs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching blogs:", error);
      } else {
        setBlogs(data || []);
        setFilteredBlogs(data || []);
      }
      setLoading(false);
    };

    fetchBlogs();
  }, [initialBlogs.length]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredBlogs(blogs);
    } else {
      const filtered = blogs.filter(
        (blog) =>
          blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBlogs(filtered);
    }
  }, [searchQuery, blogs]);

  const stats = [
    { value: `${blogs.length}+`, label: t("stats.articles") },
    { value: "50K+", label: t("stats.readers") },
    { value: "10+", label: t("stats.topics") },
  ];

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
            {t("blog.badge")}
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-3xl text-5xl text-foreground md:text-7xl" style={{ letterSpacing: "-0.04em" }}>
            {t("blog.heroTitle")}{" "}
            <span className="italic">{t("blog.heroTitleHighlight")}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t("blog.heroDesc")}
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

      {/* Search + grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-xs text-muted-foreground">
              {t("blog.showing")} {filteredBlogs.length}{" "}
              {filteredBlogs.length !== 1 ? t("blog.articles") : t("blog.article")}
            </p>
            <div className="relative w-full md:w-72">
              <MagnifyingGlass
                size={16}
                weight="bold"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="text"
                placeholder={t("blog.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                aria-label={t("blog.searchPlaceholder")}
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-minimal h-[400px] animate-pulse bg-muted" />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="card-minimal mx-auto max-w-xl px-8 py-16 text-center">
              <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Notepad size={22} weight="bold" />
              </div>
              <h3 className="mb-3 text-2xl text-foreground">{t("section.noArticles")}</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery ? t("blog.tryAdjusting") : t("blog.noArticlesDesc")}
              </p>
            </div>
          ) : (
            <motion.div
              key={searchQuery}
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredBlogs.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="card-minimal flex flex-col items-start gap-6 bg-muted p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="text-3xl text-foreground md:text-4xl">{t("section.stayUpdated")}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("section.stayUpdatedDesc")}
              </p>
            </div>
            <Link href="/#contact" className="shrink-0">
              <Button size="lg">{t("blog.getInTouch")}</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogsContent;
