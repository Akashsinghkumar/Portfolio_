"use client";

import { useEffect, useState } from "react";
import { Home, Briefcase, Mail, Download } from "lucide-react";

type SectionId = "home" | "projects" | "contact" | "about";

export default function MobileBottomNav() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const sectionIds: SectionId[] = ["home", "about", "projects", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { threshold: 0.35 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const pillClass = (isActive: boolean) =>
    `flex items-center justify-center rounded-full transition-all duration-200 ${
      isActive
        ? "bg-slate-200/80 text-slate-950 px-5 py-2.5 shadow-inner"
        : "text-slate-700 hover:text-slate-950 px-3.5 py-2.5"
    }`;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,420px)]"
    >
      <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.16)] px-2.5 py-2 flex items-center justify-between">
        {/* Home */}
        <a
          href="#home"
          onClick={() => setActive("home")}
          aria-label="Home"
          title="Home"
          className={pillClass(active === "home")}
        >
          <Home className="w-5 h-5 stroke-[2.2]" />
        </a>

        {/* View Projects */}
        <a
          href="#projects"
          onClick={() => setActive("projects")}
          aria-label="View Projects"
          title="View Projects"
          className={pillClass(active === "projects")}
        >
          <Briefcase className="w-5 h-5 stroke-[2.1]" />
        </a>

        {/* Contact */}
        <a
          href="#contact"
          onClick={() => setActive("contact")}
          aria-label="Contact"
          title="Contact"
          className={pillClass(active === "contact")}
        >
          <Mail className="w-5 h-5 stroke-[2.1]" />
        </a>

        {/* Download Resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          download
          aria-label="Download Resume"
          title="Download Resume"
          className="flex items-center justify-center rounded-full text-slate-700 hover:text-slate-950 px-3.5 py-2.5 transition-all duration-200"
        >
          <Download className="w-5 h-5 stroke-[2.1]" />
        </a>

        {/* Profile Avatar -> About */}
        <a
          href="#about"
          onClick={() => setActive("about")}
          aria-label="About Akash Kumar"
          title="About Me"
          className={`relative flex items-center justify-center rounded-full transition-all duration-200 ${
            active === "about"
              ? "bg-slate-200/80 p-1.5 ring-2 ring-slate-300"
              : "p-1.5"
          }`}
        >
          <img
            src="/developer_portrait.png"
            alt="Akash Kumar"
            className="w-7 h-7 rounded-full object-cover border border-slate-200"
          />
          <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-white" />
        </a>
      </div>
    </nav>
  );
}
