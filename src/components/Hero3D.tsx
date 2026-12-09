"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Move3d } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const Hero3DScene = dynamic(() => import("./Hero3DScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#F4EFE8]/60">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0F1E36] border-t-transparent" />
        <span className="font-mono text-[11px] text-[#475569]">
          Loading 3D studio…
        </span>
      </div>
    </div>
  ),
});

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Hero3D() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] bg-design-grid pt-10 pb-10 sm:pt-14 lg:pt-18 lg:pb-12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Left Column: Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD5] bg-[#F0E9DF] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-[11px] font-medium tracking-wide text-[#0F1E36]">
                {portfolioData.hero.availability}
              </span>
            </div>

            <h1 className="text-[40px] font-medium leading-[1.08] tracking-[-0.04em] text-[#0F1E36] sm:text-[54px] lg:text-[64px]">
              {portfolioData.hero.headline.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < portfolioData.hero.headline.length - 1 && " "}
                </span>
              ))}
            </h1>

            <p className="max-w-[560px] text-[16px] leading-[1.55] text-[#475569] sm:text-[18px]">
              {portfolioData.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1E36] px-5 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:bg-[#091324] hover:-translate-y-0.5 shadow-sm"
              >
                {portfolioData.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={portfolioData.brand.resumeUrl}
                download="Omar-Ibrahim-CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6DFD5] bg-white px-5 py-3.5 text-[14px] font-medium text-[#0F1E36] transition-all duration-200 hover:bg-[#F0E9DF] hover:-translate-y-0.5"
              >
                {portfolioData.hero.secondaryCta}
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Canvas Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="w-full"
          >
            <div className="overflow-hidden rounded-[14px] border border-[#E6DFD5] bg-white shadow-[0_18px_48px_rgba(15,30,54,0.07)]">
              {/* Preview Toolbar */}
              <div className="flex items-center justify-between border-b border-[#E6DFD5] bg-[#FAF7F2] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E6DFD5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E6DFD5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E6DFD5]" />
                </div>
                <span className="font-mono text-[11px] text-[#475569]">
                  scene / prism-sculpture.tsx
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#475569]">
                  <Move3d className="h-3.5 w-3.5 text-[#0F1E36]" />
                  Drag · Click
                </span>
              </div>

              {/* 3D Canvas Area */}
              <div className="relative h-[300px] w-full bg-gradient-to-br from-[#FAF7F2] via-[#F4EFE8] to-[#F0E9DF] sm:h-[360px]">
                <Hero3DScene reducedMotion={reducedMotion} />
                {/* UI/UX Design Spec Badges */}
                <div className="pointer-events-none absolute top-3 left-4 flex items-center gap-2">
                  <span className="rounded-md border border-[#E6DFD5] bg-white/85 px-2 py-0.5 font-mono text-[9px] text-[#0F1E36] backdrop-blur-sm">
                    1440 × AUTO
                  </span>
                  <span className="rounded-md border border-[#E6DFD5] bg-white/85 px-2 py-0.5 font-mono text-[9px] text-[#475569] backdrop-blur-sm">
                    WCAG AA
                  </span>
                </div>
                <div className="pointer-events-none absolute bottom-3 left-4 rounded-md border border-[#E6DFD5] bg-white/85 px-2.5 py-1 backdrop-blur-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                    01 / Interactive 3D Token Studio
                  </span>
                </div>
              </div>

              {/* Token Swatches & Status Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFD5] bg-white px-5 py-3.5">
                <div className="flex items-center gap-5">
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 rounded-sm bg-[#0F1E36]" />
                    <span className="font-mono text-[11px] text-[#475569]">
                      Navy
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 rounded-sm border border-[#E6DFD5] bg-white" />
                    <span className="font-mono text-[11px] text-[#475569]">
                      White
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 rounded-sm border border-[#E6DFD5] bg-[#E6D5B8]" />
                    <span className="font-mono text-[11px] text-[#475569]">
                      Cream
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-[#475569]">
                  <Check className="h-3.5 w-3.5 text-[#0F1E36]" />
                  <span>Accessible by design. Built to scale.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#E6DFD5] pt-5 font-mono text-[10px] tracking-wider text-[#475569] sm:flex-row sm:items-center">
          <span>{portfolioData.hero.footerLeft}</span>
          <a
            href="#projects"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F1E36]"
          >
            {portfolioData.hero.footerRight}
            <ArrowDown className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
