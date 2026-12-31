"use client";

import { useState, useRef, useEffect } from "react";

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
    </section>
  );
}
