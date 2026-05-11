import { projects } from "../../data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

/* ─────────────────────────────────────────────
   Static params for Next.js SSG
───────────────────────────────────────────── */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/* ─────────────────────────────────────────────
   Markdown component overrides — GitHub-style
───────────────────────────────────────────── */
const mdComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-2xl font-bold text-white mt-10 mb-4 pb-3 border-b border-white/10">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-semibold text-white mt-8 mb-3 pb-2 border-b border-white/10">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-sm font-semibold text-main mt-6 mb-2 tracking-widest uppercase">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-white/70 leading-7 mb-4">{children}</p>
  ),
  ul: ({ children }) => <ul className="space-y-2 mb-4 ml-2">{children}</ul>,
  li: ({ children }) => (
    <li className="flex gap-3 text-white/70 text-sm leading-relaxed">
      <span className="mt-2 w-1 h-1 rounded-full bg-main flex-shrink-0" />
      <span>{children}</span>
    </li>
  ),
  strong: ({ children }) => (
    <strong className="text-white font-semibold">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="px-1.5 py-0.5 rounded bg-white/10 text-main text-xs font-mono">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-black/60 border border-white/10 rounded-lg p-4 overflow-x-auto text-sm font-mono text-white/80 mb-4">
      {children}
    </pre>
  ),
};

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const allTech = Object.values(project.tech)
    .flat()
    .filter(Boolean) as string[];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* ── Hero banner ───────────────────────── */}
      <div className="relative w-full h-[340px] md:h-[420px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          priority
          className="object-cover"
        />
        {/* bottom fade to black */}
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/50 to-black" />

        {/* Back link */}
        <div className="absolute top-6 left-6">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to projects
          </Link>
        </div>

        {/* Title pinned to bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="max-w-6xl mx-auto">
            <p className="text-main text-xs tracking-widest uppercase mb-2 font-medium">
              Case Study
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ── Body: content + sidebar ───────────── */}
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        {/* ── Main README content ─────────────── */}
        <article className="flex-1 min-w-0">
          {/* Short description */}
          <p className="text-white/60 text-lg leading-relaxed mb-10 pb-8 border-b border-white/10">
            {project.description}
          </p>

          {/* Markdown */}
          <ReactMarkdown components={mdComponents}>
            {project.content}
          </ReactMarkdown>
        </article>

        {/* ── Sidebar ────────────────────────── */}
        <aside className="w-full lg:w-72 shrink-0 flex flex-col gap-5">
          {/* Links card */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3">
            <h2 className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">
              Links
            </h2>

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.title}`}
                className="flex items-center gap-3 px-4 py-2.5 rounded-md bg-main text-white text-sm font-medium hover:opacity-80 transition-all"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="8"
                    cy="8"
                    r="6.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.5 8c0-2 1-4 2.5-4s2.5 2 2.5 4-1 4-2.5 4S5.5 10 5.5 8Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M1.5 8h13M3 5h10M3 11h10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                Live Demo
              </a>
            ) : (
              <span className="flex items-center gap-3 px-4 py-2.5 rounded-md border border-white/10 text-white/30 text-sm cursor-not-allowed select-none">
                Live Demo — coming soon
              </span>
            )}

            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code of ${project.title} on GitHub`}
                className="flex items-center gap-3 px-4 py-2.5 rounded-md border border-white/20 text-white text-sm hover:border-main hover:text-main transition-all"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                View on GitHub
              </a>
            ) : (
              <span className="flex items-center gap-3 px-4 py-2.5 rounded-md border border-white/10 text-white/30 text-sm cursor-not-allowed select-none">
                Private repository
              </span>
            )}
          </div>

          {/* Tech stack grouped */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-col gap-4">
              {Object.entries(project.tech).map(([category, technologies]) =>
                technologies && technologies.length > 0 ? (
                  <div key={category}>
                    <p className="text-[10px] font-semibold tracking-widest text-white/30 uppercase mb-2">
                      {category.replace(/_/g, " ")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {technologies.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-1 rounded border border-main/20 bg-main/10 text-main"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          </div>

          {/* All tech flat */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-3">
              All Technologies
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {allTech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* ── Footer nav ───────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="border-t border-white/10 pt-10 flex justify-between items-center">
          <Link
            href="/#projects"
            className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            All projects
          </Link>
          <span className="text-white/20 text-xs">
            {projects.findIndex((p) => p.slug === slug) + 1} / {projects.length}
          </span>
        </div>
      </div>
    </main>
  );
}
