"use client";

import { useEffect, useRef, useState } from "react";
import {
  Home,
  Briefcase,
  Mail,
  Download,
  X,
  ChevronRight,
  Camera,
  LogOut,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type SectionId = "home" | "projects" | "about";

const DEFAULT_AVATAR = "/profile_avatar.jpg";
const AVATAR_STORAGE_KEY = "portfolio_profile_avatar";

const menuItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Process", href: "#process" },
  { name: "Why Work With Me", href: "#why-me" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQs", href: "#faqs" },
  { name: "Contact", href: "#contact" },
];

const WhatsappSvg = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

async function compressAvatarFile(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unavailable"));

      const minDim = Math.min(img.width, img.height);
      const sx = (img.width - minDim) / 2;
      const sy = (img.height - minDim) / 2;
      ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => reject(new Error("Invalid image"));
    img.src = dataUrl;
  });
}

export default function MobileBottomNav() {
  const [active, setActive] = useState<SectionId>("home");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR);

  const [authenticated, setAuthenticated] = useState(false);
  const [hasAdmin, setHasAdmin] = useState(true);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("Akash Kumar");
  const [authError, setAuthError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sectionIds: SectionId[] = ["home", "about", "projects"];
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
          localStorage.setItem(AVATAR_STORAGE_KEY, data.avatarUrl);
        }
      })
      .catch(() => {});

    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        setAuthenticated(Boolean(data?.authenticated));
        const adminPresent = Boolean(data?.hasAdmin);
        setHasAdmin(adminPresent);
        if (!adminPresent) {
          setAuthMode("register");
        }
      })
      .catch(() => {});
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setStatusMessage("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: authMode,
          username,
          password,
          name: displayName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data?.error || "Authentication failed.");
      } else {
        setAuthenticated(true);
        setHasAdmin(true);
        setPassword("");
        setStatusMessage("Logged in! Ab aap profile image change kar sakte hain.");
      }
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      setAuthenticated(false);
      setStatusMessage("");
      setAuthError("");
    } finally {
      setBusy(false);
    }
  };

  const saveAvatar = async (nextUrl: string) => {
    setAuthError("");
    setStatusMessage("");
    setBusy(true);
    try {
      const res = await fetch("/api/profile-avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl: nextUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data?.error || "Failed to update image.");
        return;
      }
      setAvatarUrl(nextUrl);
      if (nextUrl === DEFAULT_AVATAR) {
        localStorage.removeItem(AVATAR_STORAGE_KEY);
      } else {
        localStorage.setItem(AVATAR_STORAGE_KEY, nextUrl);
      }
      window.dispatchEvent(new CustomEvent("portfolio-avatar-updated", { detail: nextUrl }));
      setStatusMessage("Profile image updated!");
    } catch {
      setAuthError("Failed to upload image.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressAvatarFile(file);
      await saveAvatar(compressed);
    } catch {
      setAuthError("Could not process this image file.");
    } finally {
      e.target.value = "";
    }
  };

  const pillClass = (isActive: boolean) =>
    `flex items-center justify-center rounded-full transition-all duration-200 ${
      isActive
        ? "bg-slate-200/80 text-slate-950 px-5 py-2.5 shadow-inner"
        : "text-slate-700 hover:text-slate-950 px-3.5 py-2.5"
    }`;

  return (
    <>
      {/* Left-Side Slide-in Menu Drawer (opened by Profile Avatar) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="lg:hidden fixed inset-0 z-[60] flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            />

            {/* Left Drawer Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 w-[84vw] max-w-[340px] h-full bg-white text-slate-900 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Top Header: Tapping Profile Image / Name opens Login/Register + Image Change */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/80 bg-[#cdebf7]/60">
                  <button
                    type="button"
                    onClick={() => setShowProfileEditor((prev) => !prev)}
                    className="flex items-center gap-3 text-left group cursor-pointer"
                    title="Tap to change profile image"
                  >
                    <div className="relative">
                      <img
                        src={avatarUrl}
                        alt="Akash Kumar"
                        className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs group-hover:ring-2 group-hover:ring-[#d69f10] transition-all"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#e5ad19] text-slate-950 flex items-center justify-center border border-white shadow-2xs">
                        <Camera className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <div>
                      <p className="font-display font-black text-sm tracking-wider uppercase text-slate-900 group-hover:text-[#d69f10] transition-colors">
                        AKASH <span className="text-[#d69f10]">KUMAR</span>
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {authenticated ? "Tap to edit photo" : "Tap to login & edit photo"}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    aria-label="Close Menu"
                    className="p-2 rounded-full hover:bg-white/80 text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Expandable Profile Photo + Login/Register Panel */}
                <AnimatePresence>
                  {showProfileEditor && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden border-b border-slate-200 bg-slate-50/90"
                    >
                      <div className="p-4 space-y-3">
                        {authenticated ? (
                          <div className="space-y-3">
                            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                              Change Profile Photo
                            </p>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => fileInputRef.current?.click()}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#e5ad19] hover:bg-[#d69f10] text-slate-950 text-xs font-extrabold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                              >
                                <Camera className="w-3.5 h-3.5" />
                                {busy ? "Saving..." : "Choose Photo"}
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => saveAvatar(DEFAULT_AVATAR)}
                                title="Reset to Default"
                                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-950 text-xs font-bold cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                              </button>
                            </div>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={handleLogout}
                              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                            >
                              <LogOut className="w-3.5 h-3.5" />
                              Logout
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleAuthSubmit} className="space-y-2.5">
                            <div className="flex rounded-xl bg-slate-200/80 p-1 text-[11px] font-extrabold uppercase tracking-wider">
                              <button
                                type="button"
                                onClick={() => {
                                  setAuthMode("login");
                                  setAuthError("");
                                }}
                                className={`flex-1 py-1.5 rounded-lg cursor-pointer transition-colors ${
                                  authMode === "login"
                                    ? "bg-white text-slate-950 shadow-2xs"
                                    : "text-slate-600"
                                }`}
                              >
                                Login
                              </button>
                              {!hasAdmin && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAuthMode("register");
                                    setAuthError("");
                                  }}
                                  className={`flex-1 py-1.5 rounded-lg cursor-pointer transition-colors ${
                                    authMode === "register"
                                      ? "bg-white text-slate-950 shadow-2xs"
                                      : "text-slate-600"
                                  }`}
                                >
                                  Register
                                </button>
                              )}
                            </div>

                            {authMode === "register" && (
                              <input
                                type="text"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                placeholder="Full Name"
                                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#d69f10]"
                              />
                            )}
                            <input
                              type="text"
                              required
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              placeholder="Username"
                              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#d69f10]"
                            />
                            <input
                              type="password"
                              required
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Password"
                              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#d69f10]"
                            />
                            <button
                              type="submit"
                              disabled={busy}
                              className="w-full py-2 rounded-xl bg-[#e5ad19] hover:bg-[#d69f10] text-slate-950 text-xs font-extrabold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                            >
                              {busy
                                ? "Please wait..."
                                : authMode === "register"
                                ? "Register & Continue"
                                : "Login to Change Photo"}
                            </button>
                          </form>
                        )}

                        {authError && (
                          <p className="text-[11px] font-bold text-rose-600">{authError}</p>
                        )}
                        {statusMessage && (
                          <p className="text-[11px] font-bold text-emerald-600">
                            {statusMessage}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Arranged Menu Links */}
                <nav aria-label="Mobile Drawer Menu" className="px-4 py-4 flex flex-col space-y-1">
                  {menuItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold tracking-widest uppercase text-slate-800 hover:bg-[#cdebf7]/50 hover:text-[#d69f10] transition-colors"
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Bottom Profile Info: Email, 2-line Description, Social & GitHub Icons */}
              <div className="px-5 py-5 border-t border-slate-200 bg-slate-50/90 space-y-3">
                <a
                  href="mailto:akashsingh91554@gmail.com"
                  className="block text-xs font-extrabold text-[#d69f10] hover:underline break-all"
                >
                  akashsingh91554@gmail.com
                </a>

                <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-2">
                  I am a Full Stack Developer building modern, responsive, and high-performance web applications.
                </p>

                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="https://github.com/Akashsinghkumar"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#d69f10] hover:border-[#d69f10] transition-colors shadow-2xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/akash-kumar-3baa04250?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#d69f10] hover:border-[#d69f10] transition-colors shadow-2xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>

                  <a
                    href="https://wa.me/917739339852"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#d69f10] hover:border-[#d69f10] transition-colors shadow-2xs"
                  >
                    <WhatsappSvg className="w-4 h-4" />
                  </a>

                  <a
                    href="mailto:akashsingh91554@gmail.com"
                    aria-label="Email"
                    title="Email"
                    className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#d69f10] hover:border-[#d69f10] transition-colors shadow-2xs"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Pill Dock */}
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

          {/* WhatsApp (replaces Email icon in bottom dock) */}
          <a
            href="https://wa.me/917739339852"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp (+91 7739339852)"
            className="flex items-center justify-center rounded-full text-emerald-600 hover:text-emerald-700 px-3.5 py-2.5 transition-all duration-200"
          >
            <WhatsappSvg className="w-5 h-5" />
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

          {/* Profile Avatar -> Opens Left-Side Menu Drawer */}
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open Profile Menu"
            title="Menu"
            className={`relative flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
              isDrawerOpen || active === "about"
                ? "bg-slate-200/80 p-1.5 ring-2 ring-slate-300"
                : "p-1.5"
            }`}
          >
            <img
              src={avatarUrl}
              alt="Akash Kumar"
              className="w-7 h-7 rounded-full object-cover border border-slate-200"
            />
            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-white" />
          </button>
        </div>
      </nav>
    </>
  );
}
