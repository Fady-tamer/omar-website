"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!projectType) {
      setError("Please select a project type.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share a brief message (at least 10 characters).");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setProjectType("");
    setMessage("");
  };

  return (
    <footer id="contact" className="bg-[#0F1E36] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
        <span className="font-mono text-[11px] tracking-wider text-[#FAF7F2]/65">
          {portfolioData.contact.eyebrow}
        </span>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Left Column: Callout & Direct Email */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-10"
          >
            <div className="flex flex-col gap-5">
              <h2 className="text-[36px] font-medium leading-[1.12] tracking-[-0.04em] text-[#FAF7F2] sm:text-[52px]">
                {portfolioData.contact.heading.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="max-w-[480px] text-[16px] leading-[1.55] text-[#FAF7F2]/75 sm:text-[17px]">
                {portfolioData.contact.subheading}
              </p>

              {/* Copy Email Button */}
              <div className="pt-4">
                <div className="font-mono text-[10px] tracking-wider text-[#FAF7F2]/60">
                  {portfolioData.contact.dropLineLabel}
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2 inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-left transition-colors hover:bg-white/10"
                >
                  <span className="text-[18px] font-medium text-[#FAF7F2] sm:text-[22px]">
                    {portfolioData.brand.email}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 font-mono text-[10px] text-[#FAF7F2]">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <div className="font-mono text-[10px] tracking-wider text-[#FAF7F2]/60">
                {portfolioData.contact.socialsLabel}
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {portfolioData.contact.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-[#FAF7F2] transition-colors hover:bg-white/15"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-xl bg-white p-6 text-[#0F1E36] shadow-xl sm:p-8"
          >
            <h3 className="text-[20px] font-medium tracking-tight text-[#0F1E36]">
              {portfolioData.contact.formHeading}
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] p-6">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-[#0F1E36]">
                  <Check className="h-5 w-5 text-emerald-600" />
                  Message received
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                  Thanks for reaching out! I’ll review your note and get back to
                  you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-[13px] font-medium text-[#0F1E36] underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-[12px] font-medium text-[#0F1E36]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] px-3.5 py-2.5 text-[14px] text-[#0F1E36] placeholder:text-[#475569]/60 focus:border-[#0F1E36] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-[12px] font-medium text-[#0F1E36]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] px-3.5 py-2.5 text-[14px] text-[#0F1E36] placeholder:text-[#475569]/60 focus:border-[#0F1E36] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-type"
                    className="text-[12px] font-medium text-[#0F1E36]"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] px-3.5 py-2.5 text-[14px] text-[#0F1E36] focus:border-[#0F1E36] focus:outline-none"
                  >
                    <option value="">Select a project type</option>
                    {portfolioData.contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-[12px] font-medium text-[#0F1E36]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are you working on?"
                    className="resize-none rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] px-3.5 py-2.5 text-[14px] text-[#0F1E36] placeholder:text-[#475569]/60 focus:border-[#0F1E36] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-[12px] font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F1E36] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#091324]"
                >
                  Send Message
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <p className="text-center text-[11px] text-[#475569]">
                  By reaching out, you agree to a friendly conversation.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Minimal Copyright Footer */}
      <div className="border-t border-white/10 bg-[#091324]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-6 py-6 text-[12px] text-[#FAF7F2]/65 sm:flex-row sm:items-center sm:px-10 lg:px-20">
          <span>{portfolioData.contact.footerLeft}</span>
          <span>{portfolioData.contact.footerRight}</span>
        </div>
      </div>
    </footer>
  );
}
