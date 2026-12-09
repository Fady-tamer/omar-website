"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-[#E6DFD5] bg-[#F4EFE8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] tracking-wider text-[#475569]">
            {portfolioData.skills.eyebrow}
          </span>
          <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.04em] text-[#0F1E36] sm:text-[44px]">
            {portfolioData.skills.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.skills.groups.map((group, idx) => (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="h-full"
            >
              <Tilt3DCard
                maxTilt={5}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 shadow-[0_10px_30px_rgba(15,30,54,0.04)] transition-colors duration-200 hover:border-[#0F1E36]/40 sm:p-7"
              >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#475569]">
                  <span>{group.index}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F1E36]" />
                </div>

                <h3 className="mt-4 text-[21px] font-medium tracking-tight text-[#0F1E36]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#475569]">
                  {group.subtitle}
                </p>
              </div>

              <ul className="mt-6 flex flex-col divide-y divide-[#E6DFD5]/70 border-t border-[#E6DFD5]">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-2.5 text-[13px] font-medium text-[#0F1E36]"
                  >
                    <span className="font-mono text-[11px] text-[#475569]">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
