import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  GithubLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { createPublicClient } from "@/integrations/supabase/public";
import { CoverImage } from "@/components/CoverImage";
import { MarkdownContent } from "@/components/markdown/MarkdownContent";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";

interface Project {
  id: string;
  title: string;
  description: string;
  content: string | null;
  thumbnail: string | null;
  category: string;
  demo_url: string | null;
  github_url: string | null;
  tech_stack: string[] | null;
  slug: string;
}

/** Project pages are public and identical for everyone; cache and revalidate. */
export const revalidate = 300;

/** Prerender known projects; new ones are cached on first request. */
export async function generateStaticParams() {
  const supabase = createPublicClient();
  const { data } = await supabase.from("projects").select("slug");

  return (data || []).map(({ slug }) => ({ slug }));
}

async function getProject(slug: string): Promise<Project | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.thumbnail ? [{ url: project.thumbnail }] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
    alternates: {
      canonical: `/project/${slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const projectStructuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    image: project.thumbnail,
    codeRepository: project.github_url,
    author: {
      "@type": "Person",
      name: "Viet Dev",
    },
    programmingLanguage: project.tech_stack,
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.vitlaicodedao.tech",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://www.vitlaicodedao.tech/projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://www.vitlaicodedao.tech/project/${slug}`,
      },
    ],
  };

  const techStack = Array.isArray(project.tech_stack) ? project.tech_stack : [];
  const hasLinks = Boolean(project.demo_url || project.github_url);

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />
      <ReadingProgress />
      <Navigation />

      <main className="container mx-auto px-4 pb-24 pt-28 md:pb-32 md:pt-36">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={14} weight="bold" />
            Back to Case Studies
          </Link>

          <header className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5">{project.category}</p>
            <h1
              className="text-4xl text-foreground md:text-6xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              {project.description}
            </p>

            {hasLinks && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.demo_url && (
                  <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                    <Button>
                      <ArrowSquareOut weight="bold" />
                      Live Demo
                    </Button>
                  </a>
                )}
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">
                      <GithubLogo weight="bold" />
                      Source
                    </Button>
                  </a>
                )}
              </div>
            )}
          </header>

          {project.thumbnail && (
            <div className="relative mb-16 aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
              <CoverImage
                src={project.thumbnail}
                alt={project.title}
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
                className="img-muted object-cover"
              />
            </div>
          )}

          {/* `minmax(0, 1fr)` keeps wide content (code blocks, tables, pasted
              rules) inside the column instead of stretching the track. */}
          <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="min-w-0">
              {project.content ? (
                <article>
                  <h2 className="eyebrow mb-8 border-b border-border pb-4 font-mono">
                    Case Study Analysis
                  </h2>
                  <div className="overflow-x-hidden">
                    <TableOfContents content={project.content} />
                    <MarkdownContent content={project.content} />
                  </div>
                </article>
              ) : (
                <div className="card-minimal p-8 text-sm text-muted-foreground">
                  The full case study for this project is still being written.
                </div>
              )}
            </div>

            <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
              {techStack.length > 0 && (
                <section>
                  <h2 className="eyebrow mb-4 border-b border-border pb-3 font-mono">
                    Tech Stack
                  </h2>
                  <ul className="flex flex-wrap gap-1.5">
                    {techStack.map((tech) => (
                      <li key={tech} className="tag tag-neutral">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {hasLinks && (
                <section>
                  <h2 className="eyebrow mb-4 border-b border-border pb-3 font-mono">
                    Links
                  </h2>
                  <ul className="space-y-2 text-sm">
                    {project.demo_url && (
                      <li>
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
                        >
                          <ArrowSquareOut size={14} weight="bold" />
                          View Live Demo
                        </a>
                      </li>
                    )}
                    {project.github_url && (
                      <li>
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
                        >
                          <GithubLogo size={14} weight="bold" />
                          View Source
                        </a>
                      </li>
                    )}
                  </ul>
                </section>
              )}
            </aside>
          </div>

          {/* CTA */}
          <div className="card-minimal flex flex-col items-start gap-6 bg-muted p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="text-3xl text-foreground md:text-4xl">
                Need a similar solution?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Let&apos;s discuss how we can engineer a robust architecture for
                your business needs.
              </p>
            </div>
            <a href="/#contact" className="shrink-0">
              <Button size="lg">
                Book a Strategy Call
                <ArrowRight weight="bold" />
              </Button>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
