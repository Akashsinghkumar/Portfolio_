"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Plus, Download } from "lucide-react";

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(true);

  const tryUnmute = async () => {
    const video = videoRef.current;
    if (!video || !isInViewRef.current) return;
    try {
      video.muted = false;
      await video.play();
      setIsMuted(false);
    } catch {
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        isInViewRef.current = entry.isIntersecting;
        if (!video) return;

        if (!entry.isIntersecting) {
          video.muted = true;
          setIsMuted(true);
        } else {
          void tryUnmute();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    const handleFirstInteraction = () => {
      if (isInViewRef.current && videoRef.current?.muted) {
        void tryUnmute();
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 md:px-12 overflow-hidden bg-[#cdebf7] text-slate-900 transition-colors duration-300"
    >
      {/* Background Video - Starts below header and covers to the bottom */}
      <div className="absolute inset-x-0 bottom-0 top-[75px] z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-top opacity-100"
        >
          <source src="/hii_akash_kumar.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Bottom-Left Action Buttons on Banner Video (Desktop only) */}
      <div className="hidden lg:flex max-w-7xl mx-auto w-full relative z-10 mt-auto items-center gap-4">
        <a
          href="#contact"
          className="px-6 py-3.5 bg-[#e5ad19] hover:bg-[#d69f10] text-[#1e1e1e] font-extrabold text-xs tracking-widest rounded-full transition-all uppercase inline-flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          Contact Me <ArrowUpRight className="w-4 h-4" />
        </a>

        <a
          href="#projects"
          className="px-6 py-3.5 bg-white/85 hover:bg-white border border-slate-300 text-slate-900 font-extrabold text-xs tracking-widest rounded-full transition-all uppercase inline-flex items-center gap-1.5 cursor-pointer backdrop-blur-sm shadow-xs"
        >
          VIEW PROJECTS <Plus className="w-4 h-4 text-[#d69f10]" />
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3.5 bg-white/85 hover:bg-white border border-slate-300 text-slate-900 font-extrabold text-xs tracking-widest rounded-full transition-all uppercase inline-flex items-center gap-1.5 cursor-pointer backdrop-blur-sm shadow-xs"
        >
          DOWNLOAD RESUME <Download className="w-4 h-4 text-[#d69f10]" />
        </a>
      </div>
    </section>
  );
}
