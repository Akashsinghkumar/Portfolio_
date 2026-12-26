"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Shield, BookOpen, Bot, Network, X, Laptop, Tablet, Smartphone, Code } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  detailedDescription: string;
  tech: string[];
  features: string[];
  image: string;
  previewUrl?: string;
  demoUrl: string;
  githubUrl: string;
  icon: React.ComponentType<{ className?: string }>;
}

function ResponsiveLivePreview({
  url,
  title,
  device,
}: {
  url: string;
  title: string;
  device: "desktop" | "tablet" | "mobile";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 760, maxHeight: 480 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const vh = typeof window !== "undefined" ? window.innerHeight : 800;
      setContainerSize({
        width: el.clientWidth || 760,
        maxHeight: Math.max(280, Math.min(520, Math.round(vh * 0.55))),
      });
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    window.addEventListener("resize", updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [device]);

  const targetWidth = device === "desktop" ? 1280 : device === "tablet" ? 768 : 375;
  const targetHeight = device === "desktop" ? 760 : device === "tablet" ? 680 : 620;
  const maxBoxWidth = device === "desktop" ? containerSize.width : device === "tablet" ? Math.min(containerSize.width, 620) : Math.min(containerSize.width, 375);
  const scale = Math.min(1, maxBoxWidth / targetWidth, containerSize.maxHeight / targetHeight);
  const scaledHeight = Math.round(targetHeight * scale);

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <div
        className={`overflow-hidden bg-white shadow-lg transition-all duration-300 ${
          device === "mobile"
            ? "rounded-[28px] border-[6px] border-slate-800"
            : device === "tablet"
            ? "rounded-2xl border-4 border-slate-700"
            : "rounded-xl border border-slate-300"
        }`}
        style={{ width: `${Math.round(targetWidth * scale)}px`, height: `${scaledHeight}px` }}
      >
        <iframe
          key={`${url}-${device}`}
          src={url}
          title={`${title} ${device} live preview`}
          className="border-0 bg-white block"
          style={{
            width: `${targetWidth}px`,
            height: `${targetHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const featuredProjects = [
    {
      title: "JobSaathi",
      description: "Modern job portal & career matching platform connecting verified employers and candidates.",
      detailedDescription: "A fast, full-stack job discovery and recruitment platform built for Indian job seekers and employers. Features smart job search, role & salary filtering, candidate applications, and edge-accelerated performance on Cloudflare Workers.",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "TypeScript", "Responsive UI"],
      features: [
        "Fast job search and category filtering across industries and locations.",
        "Structured job cards with salary, experience, and employer details.",
        "Streamlined candidate application and employer hiring workflow.",
        "Global edge delivery on Cloudflare Workers with mobile-first design."
      ],
      image: "/project_jobsaathi.png",
      demoUrl: "https://jobsaathi.akashsingh91554.workers.dev/",
      githubUrl: "https://jobsaathi.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Nirman Consultants",
      description: "Architecture & structural engineering consultancy with 800+ projects across 40+ cities.",
      detailedDescription: "Official corporate web platform for Nirman Consultants (headquartered in Kanpur, founded in 1991 by IIT Roorkee alumnus Ajay Gupta). Showcases 800+ residential, commercial, and industrial architecture and structural engineering projects across 40+ cities.",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "Framer Motion", "SEO Engine"],
      features: [
        "Portfolio showcase spanning 800+ residential, commercial & industrial builds.",
        "Architectural & structural engineering consultancy service breakdown.",
        "Legacy & leadership profile highlighting 30+ years of engineering trust.",
        "Direct consultation inquiry flow with responsive multi-device previews."
      ],
      image: "/project_nirman.png",
      previewUrl: "https://nirman-new.akashsingh91554.workers.dev/",
      demoUrl: "https://nirman.akashsingh91554.workers.dev/",
      githubUrl: "https://nirman.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Nirman Consultants — Architectural Studio",
      description: "Architectural & structural engineering consultancy showcase with modern project galleries.",
      detailedDescription: "A refined architectural and structural engineering consultancy web application for Nirman Consultants. Highlights residential, commercial, and industrial design capabilities, structural engineering services, and direct client consultation.",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "Framer Motion", "Responsive UI"],
      features: [
        "Architectural & structural engineering service showcase.",
        "Curated residential, commercial, and industrial project galleries.",
        "Interactive consultation inquiry flow across all devices.",
        "Fast global edge delivery on Cloudflare Workers."
      ],
      image: "/project_nirman_consultants.png",
      demoUrl: "https://nirman-consultants.akashsingh91554.workers.dev/",
      githubUrl: "https://nirman-consultants.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Fateh Steel Services",
      description: "Special Alloy, Carbon & Tool Steel manufacturer and supplier with full product specs.",
      detailedDescription: "An industrial B2B manufacturing and supply portal for Fateh Steel Services (GST & Udyam Registered). Highlights Special Alloy Steel, Carbon Steel, Tool Steel, Bright Round Bars (14mm–230mm), RCS (55mm–160mm), and Hexagonal Bars (24mm–78mm).",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "Industrial UI", "Responsive Design"],
      features: [
        "Detailed catalog for Special Alloy, Carbon & Tool Steel grades.",
        "Size & specification tables for Round Bars, RCS, and Hexagonal Bars.",
        "GST & Udyam registered B2B credibility and direct quote inquiry flow.",
        "Fast edge-cached delivery on Cloudflare Workers across all devices."
      ],
      image: "/project_fateh_steel.jpg",
      demoUrl: "https://fateh-steel-services.akashsingh91554.workers.dev/",
      githubUrl: "https://fateh-steel-services.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "PolyRevive Innovation",
      description: "Sustainable PET recycling, flakes processing & eco-friendly manufacturing platform.",
      detailedDescription: "A high-performance corporate platform designed for PolyRevive Innovation Private Limited. Highlights sustainable PET bottle recycling, industrial flakes & pellets processing, environmental impact statistics, and B2B international trade workflows.",
      tech: ["React.js", "Tailwind CSS", "Cloudflare Workers", "Framer Motion", "Lucide Icons"],
      features: [
        "Interactive PET recycling stages & industrial plant walkthrough.",
        "Real-time carbon footprint and plastic diversion impact counters.",
        "B2B quote inquiry portal with enterprise email sync.",
        "Cloudflare Workers edge delivery for sub-second global speeds."
      ],
      image: "/project_polyrevive_live.png",
      demoUrl: "https://polyrevive.akashsingh91554.workers.dev/",
      githubUrl: "https://polyrevive.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Shristy Home Health Care",
      description: "Comprehensive patient, elderly, post-surgery recovery & nursing care services.",
      detailedDescription: "A modern, patient-first healthcare web portal for Shristy Home Health Care. Features detailed service breakdowns for ICU nursing, post-surgery recovery, physiotherapy, baby care, and direct WhatsApp instant consults.",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "Lucide Icons", "SEO Engine"],
      features: [
        "Complete elderly, ICU patient & newborn care service modules.",
        "Instant 24/7 WhatsApp emergency consult integration.",
        "Patient recovery testimonials and certified caregiver verification.",
        "Mobile-optimized booking flow with instant phone call actions."
      ],
      image: "/project_shristy_live.png",
      demoUrl: "https://home-health-care-website.akashsingh91554.workers.dev/",
      githubUrl: "https://home-health-care-website.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Mansha International",
      description: "Circular & flat knitting machines manufacturer, exporter & engineering specs.",
      detailedDescription: "A heavy machinery engineering catalog built for Mansha International. Showcases single-jersey, double-jersey, fleece, open-width circular knitting machines, cambox engineering specs, and global textile machinery supply.",
      tech: ["React.js", "Tailwind CSS", "Cloudflare Workers", "GSAP", "Framer Motion"],
      features: [
        "Comprehensive industrial catalog with technical specification sheets.",
        "Interactive cambox, needle track and feeder blueprint modal previews.",
        "International B2B machinery quotation request system.",
        "Ultra-fast CDN asset delivery and responsive hardware frame views."
      ],
      image: "/project_mansha_live.png",
      demoUrl: "https://mansha-international.akashsingh91554.workers.dev/",
      githubUrl: "https://mansha-international.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Prime Build Infrastructure",
      description: "Govt tenders, luxury homes, architectural fabrication & resort developments.",
      detailedDescription: "A master architectural & construction showcase platform built for Prime Build. Displays high-value government infrastructure tenders, street lighting poles, road safety barricades, custom metal fabrication, and luxury resort developments.",
      tech: ["HTML5", "Modern CSS3", "JavaScript", "Cloudflare Workers", "Responsive UI"],
      features: [
        "Government tender capabilities & public infrastructure portfolio.",
        "Luxury residential, resort & landscaping architecture showcase.",
        "Detailed fabrication, road safety & railing specification gallery.",
        "Fluid split-screen hero presentation with smooth scroll effects."
      ],
      image: "/project_primebuild_live.png",
      demoUrl: "https://prime-build-project-1.akashsingh91554.workers.dev/",
      githubUrl: "https://prime-build-project-1.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "HOS Legal & Funding",
      description: "Grants, equity, debt funding, company registration & digital business services.",
      detailedDescription: "An all-in-one corporate advisory and fintech services portal. Simplifies startup funding acquisition, government grants, debt syndication, company incorporation, regulatory compliance, and digital growth acceleration.",
      tech: ["React.js", "Tailwind CSS", "Cloudflare Workers", "Node.js", "FinTech UI"],
      features: [
        "Interactive funding readiness assessment & grant eligibility calculator.",
        "End-to-end corporate registration & trademark filing modules.",
        "Comprehensive equity, debt & startup advisory pipelines.",
        "Secure document intake workflow with instant consultation scheduler."
      ],
      image: "/project_hos_legal_live.png",
      demoUrl: "https://broken-dream-1a50.akashsingh91554.workers.dev/",
      githubUrl: "https://broken-dream-1a50.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Restro — Fine Dining & Cafe",
      description: "100% Pure Veg fine dining, interactive table booking & takeaway ordering.",
      detailedDescription: "A bespoke culinary and hospitality web application for an upscale pure vegetarian restaurant. Features categorized gourmet menus, dish dietary tags, seamless table reservation system, and takeaway ordering flows.",
      tech: ["Next.js", "Tailwind CSS", "Cloudflare Workers", "Lenis Scroll", "Framer Motion"],
      features: [
        "Interactive multi-course vegetarian menu with instant dietary filters.",
        "Real-time table reservation wizard with guest & time slot selection.",
        "Signature dish highlights, ambience photography, and customer reviews.",
        "Smooth fluid transitions and mobile-first ordering experience."
      ],
      image: "/project_restro_live.png",
      demoUrl: "https://restro.akashsingh91554.workers.dev/",
      githubUrl: "https://restro.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "HOS Bharat Digital Platform",
      description: "Strategic business ecosystem, digital consulting, enterprise & cloud solutions.",
      detailedDescription: "An enterprise digital ecosystem platform built for Indian businesses and MSMEs. Delivers end-to-end digital transformation, cloud architecture consulting, brand development, and omnichannel customer growth solutions.",
      tech: ["React.js", "Tailwind CSS", "Cloudflare Workers", "Vite", "Modern UI"],
      features: [
        "Comprehensive digital business services and technology solutions suite.",
        "Cloud infrastructure and digital transformation roadmap planner.",
        "Client success case studies and KPI growth dashboards.",
        "Optimized global edge distribution and responsive cross-device layout."
      ],
      image: "/project_hos_bharat_live.png",
      demoUrl: "https://hos-bharat.akashsingh91554.workers.dev/",
      githubUrl: "https://hos-bharat.akashsingh91554.workers.dev/",
      icon: Code,
    },
    {
      title: "Bottle Brand Website",
      description: "Premium product showcase website with modern UI and smooth animations.",
      detailedDescription: "A custom promotional and visual commerce experience for an artisanal bottle manufacturer. Built with fluid layouts, WebGL canvas transitions, user-interactive showcase modules, and smooth scrolling capabilities.",
      tech: ["React.js", "Tailwind CSS", "Node.js", "Three.js", "Framer Motion"],
      features: [
        "WebGL bottle preview with rotation control.",
        "Smooth page transition offsets.",
        "Interactive variant styling and liquid fill simulation.",
        "Lighthouse 100 SEO score optimization."
      ],
      image: "/project_bottle.png",
      demoUrl: "https://thriving-bunny-01ec14.netlify.app/",
      githubUrl: "https://github.com/Akashsinghkumar",
      icon: Code,
    },
    {
      title: "Cosmetic Brand Website",
      description: "Elegant cosmetic brand website with premium product presentation.",
      detailedDescription: "A luxurious brand experience designed for an organic skincare product line. Restructures product navigation, filters, and checkout stages with custom animations and fluid design tokens.",
      tech: ["React.js", "Tailwind CSS", "Node.js", "Lenis Scroll", "GSAP"],
      features: [
        "Custom product showcase grid with parallax reveals.",
        "Micro-interactions on ingredient details.",
        "Secure checkout form layout validation.",
        "Smooth scroll and custom transition curves."
      ],
      image: "/project_cosmetic.png",
      demoUrl: "https://thriving-bunny-01ec14.netlify.app/",
      githubUrl: "https://github.com/Akashsinghkumar",
      icon: Code,
    },
    {
      title: "Urban Garden",
      description: "Modern landscaping and gardening website with service and gallery.",
      detailedDescription: "An online platform built for an urban gardening agency. Incorporates real-time service booking, service categorization, design moodboards, and testimonials synced with database controllers.",
      tech: ["React.js", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      features: [
        "Dynamic catalog display based on local seasonality.",
        "Consultation scheduling dashboard.",
        "Static JSON backup failover configuration.",
        "Responsive photo grid with modal gallery preview."
      ],
      image: "/project_garden.png",
      demoUrl: "https://thriving-bunny-01ec14.netlify.app/",
      githubUrl: "https://github.com/Akashsinghkumar",
      icon: Code,
    },
    {
      title: "Rahul Custom Motorcycles",
      description: "Luxury motorcycle website with custom bike showcases and services.",
      detailedDescription: "A visual showcase portfolio designed for a bespoke custom chopper design garage. Includes interactive customization blueprints, gallery, custom bike features, and parts assembly details.",
      tech: ["Next.js", "Tailwind CSS", "Node.js", "Framer Motion", "MongoDB"],
      features: [
        "Interactive blueprint customizer dashboard.",
        "Immersive media galleries.",
        "Stateless sessions for inquiries inbox management.",
        "Responsive device frames matching Desktop/Tablet/Mobile viewports."
      ],
      image: "/project_motorcycle.png",
      demoUrl: "https://thriving-bunny-01ec14.netlify.app/",
      githubUrl: "https://thriving-bunny-01ec14.netlify.app/",
      icon: Code,
    },
  ];

  const otherProjects = [
    {
      title: "CyberSecNexus",
      description: "Cybersecurity Dashboard",
      icon: Shield,
      tech: ["React", "Chart.js"],
    },
    {
      title: "Learning Portal",
      description: "Online Learning Platform",
      icon: BookOpen,
      tech: ["Next.js", "Express"],
    },
    {
      title: "AI Question Answering Bot",
      description: "AI Powered Chat Assistant",
      icon: Bot,
      tech: ["FastAPI", "VectorDB"],
    },
    {
      title: "Intrusion Detection System",
      description: "Network Security System",
      icon: Network,
      tech: ["Python", "TensorFlow"],
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-[#cdebf7] text-slate-900 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Featured Projects Header */}
        <div className="flex flex-col items-start text-left">
          <h3 className="font-display font-black text-2xl md:text-3xl text-slate-900 tracking-wide uppercase">
            Featured Client <span className="text-[#d69f10]">Projects</span>
          </h3>
          <p className="text-xs text-slate-600 font-bold tracking-widest mt-2 uppercase">
            Hand-Crafted High Fidelity Case Studies
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={idx}
              className="bg-white/85 border border-slate-200/60 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#d69f10]/40 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              {/* Image Preview */}
              <div 
                className="relative h-48 w-full bg-slate-100 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
              </div>

              {/* Card Content */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-2">
                  <h4 
                    className="font-display font-black text-base text-slate-900 group-hover:text-[#d69f10] transition-colors cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-light line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {/* Tech stack badge list */}
                  <div className="text-[10px] font-mono text-slate-500 flex flex-wrap gap-1 border-t border-slate-200/40 pt-2">
                    <span className="font-bold text-slate-600">Tech:</span>
                    <span>{project.tech.slice(0, 3).join(", ")}</span>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-2 w-full pt-1">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 text-center py-2 bg-[#e5ad19] hover:bg-[#d69f10] text-[#1e1e1e] font-extrabold text-[10px] tracking-widest rounded-lg transition-colors uppercase cursor-pointer"
                    >
                      Case Study
                    </button>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center py-2 border border-slate-300 hover:border-slate-400 text-slate-800 font-extrabold text-[10px] tracking-widest rounded-lg transition-colors uppercase inline-flex justify-center items-center gap-1 cursor-pointer"
                    >
                      Visit Live <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Section */}
        <div className="space-y-8 pt-8">
          <div className="flex flex-col items-start text-left">
            <h3 className="font-display font-black text-xl text-slate-900 tracking-wide uppercase">
              Other <span className="text-[#d69f10]">Projects</span>
            </h3>
            <p className="text-[10px] text-slate-600 font-bold tracking-widest mt-1 uppercase">
              Additional Experiments & Security Blueprints
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProjects.map((project, idx) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={idx}
                  className="bg-white/85 border border-slate-200/60 p-4 rounded-xl flex items-center gap-3.5 text-left shadow-xs hover:border-[#d69f10]/40 transition-colors"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="p-2.5 bg-slate-100 border border-slate-200/40 rounded-xl text-[#d69f10]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-black text-xs text-slate-900 truncate">
                      {project.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-light truncate mt-0.5">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Case Study Mockups Dialog Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            data-lenis-prevent
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/50 backdrop-blur-md overscroll-contain"
          >
            <motion.div
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-slate-200 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden text-left shadow-2xl relative"
            >
              {/* Fixed Top Header + Device Switcher (always visible) */}
              <div className="shrink-0 p-4 md:px-6 md:pt-5 md:pb-3 border-b border-slate-200/80 bg-white space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display font-black text-lg sm:text-xl md:text-2xl text-slate-900 truncate">
                    {selectedProject.title}
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close Preview"
                    className="p-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-full text-slate-600 hover:text-slate-900 transition-all cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Mockup switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 p-2 rounded-xl border border-slate-200/60">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider px-2">
                    Interactive Preview
                  </span>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => setPreviewDevice("desktop")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        previewDevice === "desktop"
                          ? "bg-[#e5ad19] text-[#1e1e1e] shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Laptop className="w-3.5 h-3.5" /> Desktop
                    </button>
                    <button
                      onClick={() => setPreviewDevice("tablet")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        previewDevice === "tablet"
                          ? "bg-[#e5ad19] text-[#1e1e1e] shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Tablet className="w-3.5 h-3.5" /> Tablet
                    </button>
                    <button
                      onClick={() => setPreviewDevice("mobile")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        previewDevice === "mobile"
                          ? "bg-[#e5ad19] text-[#1e1e1e] shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" /> Mobile
                    </button>
                  </div>
                </div>
              </div>

              {/* Scrollable Modal Body */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain p-4 md:p-6 space-y-6"
              >

              {/* Screen Mockup Frame — Real Live Interactive Website (All Projects) */}
              <div className="w-full flex items-center justify-center p-3 md:p-5 bg-slate-50 border border-slate-200/50 rounded-2xl overflow-hidden">
                <ResponsiveLivePreview
                  url={selectedProject.previewUrl || selectedProject.demoUrl}
                  title={selectedProject.title}
                  device={previewDevice}
                />
              </div>

              {/* Specifications details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="space-y-3">
                  <h4 className="font-display font-black text-sm text-slate-900 uppercase">Project Overview</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {selectedProject.detailedDescription}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-display font-black text-sm text-slate-900 uppercase">Key Features & Engineering</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d69f10] mt-1.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="space-y-3 pt-2">
                <h4 className="font-display font-black text-sm text-slate-900 uppercase">Technologies & Libraries</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((item: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-mono text-[#d69f10]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions Footer */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-[#e5ad19] text-[#1e1e1e] font-extrabold text-xs tracking-widest rounded-full hover:bg-[#d69f10] transition-colors uppercase inline-flex items-center gap-1.5"
                >
                  LIVE DEMO PREVIEW <ArrowUpRight className="w-4 h-4" />
                </a>
                
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 border border-slate-300 hover:border-slate-400 text-slate-800 hover:text-slate-950 font-extrabold text-xs tracking-widest rounded-full transition-colors uppercase inline-flex items-center gap-1.5"
                  >
                    VISIT WEBSITE <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
