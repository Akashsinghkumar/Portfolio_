"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

const DEFAULT_AVATAR = "/profile_avatar.jpg";
const AVATAR_STORAGE_KEY = "portfolio_profile_avatar";

export default function Navbar() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR);

  useEffect(() => {
    const localSaved =
      typeof window !== "undefined" ? localStorage.getItem(AVATAR_STORAGE_KEY) : null;
    if (localSaved) {
      setAvatarUrl(localSaved);
    }

    fetch("/api/profile-avatar")
      .then((res) => res.json())
      .then((data) => {
        if (data?.persisted && data?.avatarUrl) {
          setAvatarUrl(data.avatarUrl);
        }
      })
      .catch(() => {});

    const handleAvatarUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setAvatarUrl(customEvent.detail);
      }
    };

    window.addEventListener("portfolio-avatar-updated", handleAvatarUpdate);
    return () => window.removeEventListener("portfolio-avatar-updated", handleAvatarUpdate);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { name: "HOME", href: "#" },
    { name: "ABOUT", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "SERVICES", href: "#services" },
    { name: "PROCESS", href: "#process" },
  ];

  const moreLinks = [
    { name: "WHY WORK WITH ME", href: "#why-me" },
    { name: "TESTIMONIALS", href: "#testimonials" },
    { name: "FAQS", href: "#faqs" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[76px] px-6 md:px-12 bg-[#cdebf7] border-b border-slate-300 shadow-md flex items-center">
      {/* Embedded Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#e5ad19] origin-left"
      />

      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Profile Avatar + Logo (Left Side) */}
        <a
          href="#"
          className="inline-flex items-center gap-3 font-display font-black text-2xl tracking-wider text-slate-900 uppercase"
        >
          <img
            src={avatarUrl}
            alt="Akash Kumar"
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
          />
          <span>
            AKASH <span className="text-[#d69f10]">KUMAR</span>
          </span>
        </a>

        {/* Desktop Navigation (Right Side) */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-bold tracking-wider text-slate-900 uppercase">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#d69f10] transition-colors py-1"
            >
              {link.name}
            </a>
          ))}

          {/* More Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              onMouseEnter={() => setIsMoreOpen(true)}
              className="hover:text-[#d69f10] transition-colors py-1 inline-flex items-center gap-1 cursor-pointer"
            >
              MORE <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMoreOpen ? "rotate-180 text-[#d69f10]" : ""}`} />
            </button>

            <AnimatePresence>
              {isMoreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseLeave={() => setIsMoreOpen(false)}
                  className="absolute top-full right-0 mt-2 w-52 bg-white border border-slate-200/80 rounded-2xl p-2 shadow-xl backdrop-blur-md flex flex-col space-y-1"
                >
                  {moreLinks.map((mLink) => (
                    <a
                      key={mLink.name}
                      href={mLink.href}
                      onClick={() => setIsMoreOpen(false)}
                      className="px-4 py-2.5 hover:bg-slate-100 rounded-xl text-left text-xs font-bold text-slate-900 hover:text-[#d69f10] transition-colors"
                    >
                      {mLink.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>
    </header>
  );
}
