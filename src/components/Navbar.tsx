"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF7F2]/85 border-b border-[#E6DFD5]">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-20">
        {/* Monogram & Brand */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F1E36] font-mono text-xs font-medium text-[#FAF7F2] transition-transform duration-200 group-hover:scale-105">
            {portfolioData.brand.monogram}
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[#0F1E36]">
            {portfolioData.brand.name}
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#475569] transition-colors hover:text-[#0F1E36]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1E36] px-4 py-2.5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#091324] hover:-translate-y-0.5 shadow-sm"
          >
            Let’s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E6DFD5] bg-white text-[#0F1E36] transition-colors hover:bg-[#F0E9DF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#E6DFD5] bg-[#FAF7F2] md:hidden"
          >
            <nav
              className="flex flex-col gap-1 px-6 py-5"
              aria-label="Mobile navigation"
            >
              {portfolioData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#475569] transition-colors hover:bg-[#F0E9DF] hover:text-[#0F1E36]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1E36] px-4 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#091324]"
              >
                Let’s Talk
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
