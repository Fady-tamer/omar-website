"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Terminal, X } from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

function ProjectMockup({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative flex aspect-video w-full items-center justify-center overflow-hidden p-4 sm:p-6"
      style={{ backgroundColor: project.accentBg }}
    >
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#0F1E36]/10 bg-white shadow-[0_12px_30px_rgba(15,30,54,0.08)]">
        {/* Mini Browser Toolbar */}
        <div className="flex items-center justify-between border-b border-[#E6DFD5] bg-[#FAF7F2] px-3 py-2">
          <span className="text-[8px] tracking-widest text-[#A1A9B3]">
            ● ● ●
          </span>
          <span className="font-mono text-[9px] text-[#475569]">
            {project.mockupUrl}
          </span>
          <span className="w-6" />
        </div>

        {/* Mockup Content by Project */}
        {project.mockupType === "forma" && (
          <div className="grid flex-1 grid-cols-[88px_1fr] bg-[#F7F8FA]">
            <div className="flex flex-col gap-2.5 bg-[#274C62] p-3 text-white">
              <span className="text-[12px] font-semibold">forma.</span>
              <div className="flex flex-col gap-1 text-[8px] text-[#D8E1EC]">
                <span className="font-medium text-white">Overview</span>
                <span>Transactions</span>
                <span>Budgets</span>
                <span>Analytics</span>
              </div>
            </div>
            <div className="flex flex-col justify-between p-3.5">
              <div>
                <div className="text-[12px] font-semibold text-[#0F1E36]">
                  Your money, at a glance.
                </div>
                <div className="text-[8px] text-[#475569]">
                  Welcome back, Jamie. Here’s where you stand.
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "BALANCE", val: "$24,680" },
                  { label: "THIS MONTH", val: "$6,840" },
                  { label: "SAVED", val: "$1,240" },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded border border-[#E6DFD5] bg-white p-2"
                  >
                    <div className="font-mono text-[6px] text-[#475569]">
                      {tile.label}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold text-[#0F1E36]">
                      {tile.val}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-end gap-1.5 pt-1">
                {[38, 62, 48, 84, 56, 72, 92].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-[#274C62]/80"
                    style={{ height: `${Math.round(h * 0.35)}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {project.mockupType === "serein" && (
          <div className="flex flex-1 flex-col justify-between bg-[#FAF7F2] p-4">
            <div className="text-[13px] font-semibold text-[#0F1E36]">
              serein
            </div>
            <div>
              <div className="text-[18px] font-medium leading-tight text-[#0F1E36]">
                Good care starts
                <br />
                with being heard.
              </div>
              <div className="mt-1 text-[9px] text-[#475569]">
                Find the right specialist, on your terms.
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#E6DFD5] bg-white px-3 py-2 text-[9px] text-[#0F1E36]">
              <span className="text-[#475569]">Specialty ↓ &nbsp; Location ↓</span>
              <span className="font-semibold">Find care ↗</span>
            </div>
            <div className="flex gap-4 text-[8px] font-medium text-[#0F1E36]">
              <span>Primary care ↗</span>
              <span>Mental health ↗</span>
              <span>Specialist care ↗</span>
            </div>
          </div>
        )}

        {project.mockupType === "baseline" && (
          <div className="grid flex-1 grid-cols-[88px_1fr] bg-white">
            <div className="flex flex-col gap-2.5 bg-[#0F1E36] p-3 text-white">
              <span className="text-[11px] font-semibold">baseline</span>
              <div className="flex flex-col gap-1 text-[8px] text-[#D8E1EC]">
                <span>Foundations</span>
                <span className="font-medium text-white">Components</span>
                <span>Patterns</span>
                <span>Resources</span>
              </div>
            </div>
            <div className="flex flex-col justify-between p-3.5">
              <div>
                <div className="text-[16px] font-semibold text-[#0F1E36]">
                  Button
                </div>
                <div className="text-[8px] text-[#475569]">
                  A clear next step, for every interaction.
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-md bg-[#FAF7F2] p-3">
                <div className="flex gap-2">
                  <span className="rounded bg-[#0F1E36] px-2.5 py-1 text-[8px] font-medium text-white">
                    Primary
                  </span>
                  <span className="rounded border border-[#E6DFD5] bg-white px-2.5 py-1 text-[8px] font-medium text-[#0F1E36]">
                    Secondary
                  </span>
                  <span className="rounded px-2.5 py-1 text-[8px] font-medium text-[#0F1E36]">
                    Tertiary
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="rounded bg-[#0F1E36] px-2.5 py-1 text-[8px] font-medium text-white">
                    Default
                  </span>
                  <span className="rounded border border-[#E6DFD5] bg-white px-2.5 py-1 text-[8px] font-medium text-[#0F1E36]">
                    Hover
                  </span>
                  <span className="rounded border border-[#E6DFD5] bg-[#F0E9DF] px-2.5 py-1 text-[8px] font-medium text-[#475569]">
                    Disabled
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {project.mockupType === "objects" && (
          <div className="flex flex-1 flex-col justify-between bg-[#FAF7F2] p-4">
            <div className="flex items-center justify-between text-[#0F1E36]">
              <span className="text-[14px] font-medium">objects.</span>
              <span className="text-[8px] text-[#475569]">
                Shop &nbsp; Journal &nbsp; Bag (0)
              </span>
            </div>
            <div className="grid grid-cols-[1.2fr_0.8fr] items-center gap-3 rounded-md bg-[#E9E2D7] p-3">
              <div>
                <div className="font-mono text-[6px] tracking-wider text-[#475569]">
                  MADE FOR THE EVERYDAY
                </div>
                <div className="mt-1 text-[16px] font-medium leading-tight text-[#0F1E36]">
                  Fewer things.
                  <br />
                  Better living.
                </div>
                <div className="mt-2 text-[8px] font-medium text-[#0F1E36]">
                  Discover the collection ↗
                </div>
              </div>
              <div className="flex flex-col items-center justify-center rounded bg-[#FAF7F2] p-3">
                <div className="h-14 w-10 rounded-2xl bg-gradient-to-b from-[#D4C5B0] to-[#B8A48C]" />
                <span className="mt-1.5 font-mono text-[6px] text-[#475569]">
                  THE ESSENTIALS / 01
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects.items
      : portfolioData.projects.items.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section id="projects" className="bg-[#FAF7F2] bg-design-grid py-16 sm:py-22">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-20">
        {/* Section Header */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] tracking-wider text-[#475569]">
            {portfolioData.projects.eyebrow}
          </span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.04em] text-[#0F1E36] sm:text-[46px]">
              {portfolioData.projects.heading}
            </h2>
            <p className="max-w-[380px] text-[14px] leading-[1.5] text-[#475569] sm:text-[15px]">
              {portfolioData.projects.subheading}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E6DFD5] pb-5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {portfolioData.projects.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#0F1E36] text-white"
                    : "bg-[#F0E9DF] text-[#475569] hover:text-[#0F1E36]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div
          layout
          className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD5] bg-white shadow-[0_12px_36px_rgba(15,30,54,0.05)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(15,30,54,0.09)]"
              >
                {/* 16:9 Interactive Preview */}
                <div className="overflow-hidden border-b border-[#E6DFD5] transition-transform duration-300 group-hover:scale-[1.01]">
                  <ProjectMockup project={project} />
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-[#475569]">
                        {project.categoryLabel}
                      </span>
                      <span className="rounded bg-[#FAF7F2] px-2 py-0.5 font-mono text-[10px] text-[#0F1E36] border border-[#E6DFD5]">
                        {project.uxFocus}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-medium tracking-tight text-[#0F1E36] sm:text-[22px]">
                      {project.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-[#475569]">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#F0E9DF] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 border-t border-[#E6DFD5] pt-4 text-[13px] font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-[#0F1E36] transition-colors hover:underline cursor-pointer"
                      >
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#475569] transition-colors hover:text-[#0F1E36]"
                      >
                        {project.liveLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 font-mono text-[11px] text-[#475569]/80">
          {portfolioData.projects.note}
        </p>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E36]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6DFD5] bg-[#FAF7F2] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E6DFD5] pb-5">
                <div>
                  <span className="font-mono text-[10px] tracking-wider text-[#475569]">
                    {selectedProject.categoryLabel} · {selectedProject.uxFocus}
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-1.5 text-[22px] font-medium tracking-tight text-[#0F1E36] sm:text-[26px]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6DFD5] bg-white text-[#0F1E36] hover:bg-[#F0E9DF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                <div className="rounded-xl border border-[#E6DFD5] bg-white p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#0F1E36]">
                    <Layers className="h-4 w-4" />
                    01 / THE CHALLENGE
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                    {selectedProject.caseStudy.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6DFD5] bg-white p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#0F1E36]">
                    <Sparkles className="h-4 w-4" />
                    02 / UI/UX APPROACH
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                    {selectedProject.caseStudy.uxApproach}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6DFD5] bg-white p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#0F1E36]">
                    <Terminal className="h-4 w-4" />
                    03 / FRONT-END & ENGINEERING
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                    {selectedProject.caseStudy.engineering}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFD5] pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F0E9DF] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1E36] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#091324]"
                >
                  {selectedProject.liveLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
