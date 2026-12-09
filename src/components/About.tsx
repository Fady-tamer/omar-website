"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
    const start = performance.now();

    let rafId: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="border-y border-[#E6DFD5] bg-[#F4EFE8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
          {/* Framed Portrait Card with Warm Cream Offset Backdrop & 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-[380px]"
          >
            <Tilt3DCard maxTilt={8} className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-lg border border-[#E6DFD5] bg-[#E6DFD5]/60"
              />
              {/* Figma-style corner anchor handles */}
              <span aria-hidden="true" className="absolute -top-1 -left-1 z-10 h-2.5 w-2.5 border border-[#0F1E36] bg-white" />
              <span aria-hidden="true" className="absolute -top-1 -right-1 z-10 h-2.5 w-2.5 border border-[#0F1E36] bg-white" />
              <span aria-hidden="true" className="absolute -bottom-1 -left-1 z-10 h-2.5 w-2.5 border border-[#0F1E36] bg-white" />
              <span aria-hidden="true" className="absolute -bottom-1 -right-1 z-10 h-2.5 w-2.5 border border-[#0F1E36] bg-white" />

              <div className="relative flex h-[340px] flex-col justify-between rounded-md border-[10px] border-white bg-[#F0E9DF] p-6 shadow-[0_18px_48px_rgba(15,30,54,0.07)] sm:h-[360px]">
                <span className="font-mono text-[11px] text-[#475569]">
                  {portfolioData.about.portraitIndex}
                </span>

                <div className="select-none text-[84px] font-medium leading-none tracking-[-0.08em] text-[#0F1E36] sm:text-[96px]">
                  {portfolioData.about.monogramLarge}
                </div>

                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-[#475569]">
                  <span>{portfolioData.about.portraitTag}</span>
                  <span className="hidden sm:inline">
                    {portfolioData.about.portraitLabel}
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col gap-4"
          >
            <span className="font-mono text-[11px] tracking-wider text-[#475569]">
              {portfolioData.about.eyebrow}
            </span>

            <h2 className="text-[32px] font-medium leading-[1.16] tracking-[-0.04em] text-[#0F1E36] sm:text-[42px]">
              {portfolioData.about.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="pt-1 text-[18px] font-medium leading-[1.5] text-[#0F1E36] sm:text-[20px]">
              {portfolioData.about.lead}
            </p>

            <p className="text-[15px] leading-[1.6] text-[#475569] sm:text-[16px]">
              {portfolioData.about.body}
            </p>

            <p className="text-[14px] font-medium text-[#475569] sm:text-[15px]">
              {portfolioData.about.closing}
            </p>

            {/* UI/UX Workflow Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {portfolioData.about.processSteps.map((step) => (
                <span
                  key={step}
                  className="rounded-md border border-[#E6DFD5] bg-white px-3 py-1.5 font-mono text-[11px] text-[#0F1E36]"
                >
                  {step}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Metrics Row */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {portfolioData.about.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-xl border border-[#E6DFD5] bg-white p-6 shadow-[0_6px_24px_rgba(15,30,54,0.04)]"
            >
              <div className="font-sans text-[36px] font-medium leading-[1.2] tracking-tight text-[#0F1E36] sm:text-[40px]">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-1 text-[13px] text-[#475569]">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 font-mono text-[11px] text-[#475569]/80">
          {portfolioData.about.note}
        </p>
      </div>
    </section>
  );
}
