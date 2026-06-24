import { type ChangeEvent, type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import ContactConstellationBackground from "./ContactConstellationBackground";

const slideEase = [0.22, 1, 0.36, 1] as const;
const contactEmail = "theorbitroom1@gmail.com";
const instagramUrl = "https://www.instagram.com/theorbitroom1";
const linkedInUrl = "https://www.linkedin.com/company/133284067";
const contactCards: Array<{
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}> = [
  { label: "Email", value: contactEmail, href: `mailto:${contactEmail}` },
  { label: "Instagram", value: "@theorbitroom1", href: instagramUrl, external: true },
  { label: "LinkedIn", value: "The Orbit Room", href: linkedInUrl, external: true },
  { label: "Availability", value: "Available for new projects" },
];

const mainServices = [
  "Creative Design",
  "Video Editing",
  "Website Designing",
  "Full Digital Setup",
];

const extraServices = [
  "Branding",
  "Social Media Creatives",
  "Reels / Shorts Editing",
  "Landing Page",
  "Portfolio Website",
  "Business Website",
];

const budgetOptions = [
  "₹0 – ₹5,000",
  "₹5,000 – ₹15,000",
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
];

const inputClass =
  "w-full rounded-[24px] border border-white/[0.12] bg-white/[0.035] px-5 py-4 text-[15px] text-[#f4f7fb] outline-none transition-all duration-300 placeholder:text-[#6f7580] focus:border-[#8fc7ff]/50 focus:bg-white/[0.055] focus:shadow-[0_0_34px_rgba(74,150,255,0.14)]";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: slideEase },
});

export default function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  const handleAttachment = (event: ChangeEvent<HTMLInputElement>) => {
    setAttachmentName(event.target.files?.[0]?.name ?? "");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative isolate overflow-x-hidden bg-transparent text-[#eef4ff]">
      <ContactConstellationBackground />
      <div className="pointer-events-none fixed inset-0 z-10 bg-[linear-gradient(180deg,rgba(3,3,3,0.24),rgba(3,3,3,0.34)_44%,rgba(3,3,3,0.46)_100%)]" />
      <section className="relative z-20 min-h-screen overflow-hidden px-4 pb-20 pt-[150px] sm:px-6 md:px-12">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_18%,rgba(8,14,24,0.22),transparent_34%)]" />

        <div className="relative z-20 mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <motion.div {...reveal(0.15)} className="lg:sticky lg:top-28">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.38em] text-[#8fa3bd]">
              Contact / The Orbit Room
            </p>
            <h1
              className="max-w-[760px] text-[clamp(54px,8vw,116px)] font-black leading-[0.96] text-[#f8fbff]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Tell us what you’re building.
            </h1>
            <p className="mt-8 max-w-[620px] text-[17px] font-light leading-[1.85] text-[#a9b2bf] md:text-[19px]">
              Whether you need creatives, videos, websites, or a complete digital presence,
              The Orbit Room can help shape it around your brand.
            </p>
          </motion.div>

          <motion.form
            {...reveal(0.28)}
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[38px] border border-white/[0.12] bg-[linear-gradient(145deg,rgba(7,8,10,0.74),rgba(12,14,18,0.62),rgba(5,5,6,0.74))] p-5 shadow-[0_34px_120px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[14px] md:p-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(104,174,255,0.14),transparent_30%),radial-gradient(circle_at_12%_92%,rgba(210,230,255,0.07),transparent_32%)]" />
            <div className="relative z-10 space-y-7">
              <div className="grid gap-5 md:grid-cols-2">
                <input className={inputClass} name="name" placeholder="Your name" type="text" />
                <input className={inputClass} name="brand" placeholder="Your brand or business name" type="text" />
                <input className={inputClass} name="email" placeholder="you@example.com" type="email" />
                <input className={inputClass} name="phone" placeholder="+91 XXXXX XXXXX" type="tel" />
              </div>

              <div>
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#9aa9bb]">
                  I’m interested in...
                </p>
                <div className="flex flex-wrap gap-3">
                  {[...mainServices, ...extraServices].map((service) => {
                    const selected = selectedServices.includes(service);
                    const isMain = mainServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`rounded-full border px-4 py-3 text-[12px] font-semibold tracking-[0.04em] transition-all duration-300 ${
                          selected
                            ? "border-[#b9dcff]/55 bg-[#132238]/72 text-[#f4f8ff] shadow-[0_0_34px_rgba(78,156,255,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]"
                            : isMain
                              ? "border-white/[0.16] bg-white/[0.045] text-[#cdd5df] hover:border-[#8ec8ff]/42 hover:bg-white/[0.07]"
                              : "border-white/[0.1] bg-white/[0.025] text-[#8e96a1] hover:border-white/[0.2] hover:text-[#dbe5f0]"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#9aa9bb]">
                  Project Budget (INR)
                </p>
                <div className="flex flex-wrap gap-3">
                  {budgetOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBudget(option)}
                      className={`rounded-full border px-4 py-3 text-[12px] font-semibold transition-all duration-300 ${
                        budget === option
                          ? "border-[#d7ecff]/58 bg-[#e7e8e8] text-[#070707] shadow-[0_14px_44px_rgba(124,190,255,0.18)]"
                          : "border-white/[0.12] bg-white/[0.025] text-[#aeb7c3] hover:border-[#8ec8ff]/38 hover:text-[#f3f7fb]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                className={`${inputClass} min-h-[170px] resize-y leading-[1.7]`}
                name="details"
                placeholder="Tell us about your project, goals, timeline, references, or anything important."
              />

              <label className="group block cursor-pointer rounded-[28px] border border-dashed border-white/[0.16] bg-white/[0.03] p-5 transition-all duration-300 hover:border-[#8ec8ff]/42 hover:bg-white/[0.055] hover:shadow-[0_0_42px_rgba(80,150,245,0.12)]">
                <input
                  className="sr-only"
                  type="file"
                  accept="image/*,.pdf,video/*,.doc,.docx,.ppt,.pptx,.txt"
                  onChange={handleAttachment}
                />
                <span className="block text-[15px] font-semibold text-[#f4f7fb]">Add attachment</span>
                <span className="mt-2 block text-[13px] leading-[1.6] text-[#8f98a5]">
                  {attachmentName || "Upload references, brief, logo, examples, or project files."}
                </span>
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-[linear-gradient(135deg,#f3f8ff,#9fc8f5_48%,#e8edf2)] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.15em] text-[#050506] shadow-[0_22px_70px_rgba(86,150,235,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_82px_rgba(104,174,255,0.28)]"
                >
                  Send Request
                </button>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.13em] text-[#e8eef6] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#68d391]/38 hover:bg-white/[0.07]"
                >
                  Message us on Instagram
                </a>
              </div>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-full border border-[#8ec8ff]/18 bg-[#0b1624]/72 px-5 py-3 text-[13px] text-[#c8d9ec]"
                >
                  Thanks! Your request has been prepared. We’ll get back to you soon.
                </motion.p>
              )}
            </div>
          </motion.form>
        </div>
      </section>

      <section className="relative z-20 px-4 py-20 sm:px-6 md:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-4 md:grid-cols-4">
          {contactCards.map(({ label, value, href, external }, index) => (
            <motion.a
              key={label}
              {...reveal(index * 0.05)}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="rounded-[28px] border border-white/[0.1] bg-white/[0.035] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.36)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8ec8ff]/30 hover:bg-white/[0.055]"
            >
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7f8a98]">{label}</p>
              <p className="text-[16px] font-medium leading-[1.5] text-[#edf3f9]">{value}</p>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="relative z-20 px-4 py-24 sm:px-6 md:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-10 border-y border-white/[0.08] py-20 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8fa3bd]">
              Studio Info
            </p>
            <h2
              className="text-[clamp(42px,5vw,78px)] font-black leading-[1.02] text-[#f8fbff]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Let’s build your brand’s orbit.
            </h2>
          </div>
          <div>
            <p className="max-w-[720px] text-[17px] font-light leading-[1.85] text-[#a9b2bf]">
              Share your idea, references, or current brand problem. We’ll review it and get back
              with the best way to move forward.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                ["Response time", "Usually within 24 hours"],
                ["Location", "India / Remote"],
                ["Services", "Creatives, Videos, Websites"],
                [
                  "Best for",
                  "startups, local businesses, creators, service brands, cafes, salons, coaches, clinics, and modern businesses",
                ],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-5">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7f8a98]">
                    {label}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#d7dde5]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-20 flex flex-col gap-8 border-t border-white/[0.08] bg-[#020202]/[0.72] px-6 py-12 backdrop-blur-[3px] md:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-[#e9edf2]">
              The Orbit Room
            </p>
            <p className="mt-3 text-[13px] text-[#9aa4b1]">Creatives • Videos • Websites</p>
            <p className="mt-2 text-[12px] text-white/38">Built around your brand.</p>
          </div>
          <div className="flex flex-wrap gap-5 md:justify-end">
            {[
              ["Work", "/#hero"],
              ["Services", "/#services"],
              ["About", "/#benefits"],
              ["Contact", "/contact"],
              ["Instagram", instagramUrl],
              ["LinkedIn", linkedInUrl],
            ].map(([label, href]) => {
              const isSocial = label === "Instagram" || label === "LinkedIn";
              return (
              <a
                key={label}
                href={href}
                target={isSocial ? "_blank" : undefined}
                rel={isSocial ? "noopener noreferrer" : undefined}
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/38 transition-colors duration-200 hover:text-[#e1e8f0]"
              >
                {label}
              </a>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
