export default function Footer() {
  const contactEmail = "theorbitroom1@gmail.com";
  const links = [
    ["Instagram", "https://www.instagram.com/theorbitroom1", true],
    ["LinkedIn", "https://www.linkedin.com/company/133284067", true],
    ["Email", `mailto:${contactEmail}`, false],
    ["Contact", "#cta", false],
  ] as const;

  return (
    <footer className="flex flex-col items-center justify-between gap-5 border-t border-white/[0.07] bg-[#020202]/[0.62] px-6 py-10 backdrop-blur-[2px] md:flex-row md:px-12">
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#e1e3e6]">
        The Orbit Room
      </span>
      <p className="text-[11px] tracking-[0.05em] text-white/28">
        Copyright 2026 The Orbit Room. All rights reserved.
      </p>
      <div className="flex flex-wrap justify-center gap-6 md:gap-7">
        {links.map(([label, href, external]) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/35 transition-colors duration-200 hover:text-[#e1e3e6]"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
