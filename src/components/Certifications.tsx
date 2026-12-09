"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

export function Certifications() {
  return (
    <section id="certifications" className="bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] tracking-wider text-[#475569]">
            {portfolioData.certifications.eyebrow}
          </span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.04em] text-[#0F1E36] sm:text-[44px]">
              {portfolioData.certifications.heading}
            </h2>
            <p className="max-w-[340px] text-[14px] leading-[1.5] text-[#475569] sm:text-[15px]">
              {portfolioData.certifications.subheading}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.certifications.items.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="h-full"
            >
              <Tilt3DCard
                maxTilt={5}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 shadow-[0_10px_30px_rgba(15,30,54,0.04)] transition-colors duration-200 hover:border-[#0F1E36]/35 sm:p-7"
              >
              <div>
                <div className="inline-flex rounded-md bg-[#F0E9DF] px-3 py-1.5 text-[12px] font-semibold text-[#0F1E36]">
                  {cert.issuerBadge}
                </div>

                <h3 className="mt-5 text-[19px] font-medium leading-[1.3] tracking-tight text-[#0F1E36]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-[#475569]">
                  {cert.issuerPlatform}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#E6DFD5] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569]">
                  <span>{cert.issuedDate}</span>
                  <span className="rounded bg-[#FAF7F2] px-2 py-0.5 font-mono text-[10px] text-[#0F1E36] border border-[#E6DFD5]">
                    {cert.credentialId}
                  </span>
                </div>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0F1E36] transition-colors hover:underline"
                >
                  Verify Credential
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        <p className="mt-5 font-mono text-[11px] text-[#475569]/80">
          {portfolioData.certifications.note}
        </p>
      </div>
    </section>
  );
}
