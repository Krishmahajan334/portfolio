"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal, Cpu, Sparkles, Wrench, Layers, Award, GitBranch, Mail, Image as ImageIcon, ShieldCheck } from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Patents", href: "/patents" },
    { name: "About", href: "#about" },
    { name: "Journey", href: "#journey" },
    { name: "Gallery", href: "/gallery" },
    { name: "GitHub", href: "#github-activity" },
    { name: "Contact", href: "#contact-form" },
  ];

  const resolveHref = (href: string) => {
    if (href.startsWith("#") && pathname !== "/") {
      return `/${href}`;
    }
    return href;
  };

  const linkIcons: { [key: string]: React.ReactNode } = {
    Home: <Cpu className="w-4 h-4 text-brand-cyan" />,
    About: <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" />,
    Skills: <Wrench className="w-4 h-4 text-brand-cyan" />,
    Projects: <Layers className="w-4 h-4 text-brand-cyan" />,
    Patents: <ShieldCheck className="w-4 h-4 text-brand-green" />,
    Journey: <Award className="w-4 h-4 text-brand-cyan" />,
    Gallery: <ImageIcon className="w-4 h-4 text-brand-cyan" />,
    GitHub: <GitBranch className="w-4 h-4 text-brand-cyan" />,
    Contact: <Mail className="w-4 h-4 text-brand-cyan" />,
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section tracking for active highlights
      const sections = navLinks.map(link => link.href.substring(1));
      let currentSection = "home";

      for (const sectionId of sections) {
        if (sectionId === "gallery" || sectionId.startsWith("/")) continue; // Skip non-hash links
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = sectionId;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#050816]/85 backdrop-blur-[3px] border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-4"
            : "bg-[#050816]/40 backdrop-blur-[2px] border-b border-white/5 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href={resolveHref("#home")}
            className="flex items-center gap-2 group font-heading font-bold text-lg tracking-wider text-white"
          >
            <div className="p-1 rounded-lg bg-brand-cyan/5 border border-brand-cyan/15 group-hover:border-brand-cyan/60 group-hover:shadow-[0_0_12px_rgba(0,245,255,0.35)] transition-all">
              <svg className="w-5 h-5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" stroke="url(#nav-logo-grad)" strokeWidth="3.5" fill="rgba(0, 245, 255, 0.05)" />
                <path d="M32 30V70M32 50L48 30M32 50L48 70M52 70V30L68 52L84 30V70" stroke="url(#nav-logo-grad)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                <defs>
                  <linearGradient id="nav-logo-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00F5FF" />
                    <stop offset="100%" stopColor="#7F5AF0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span>
              krishmahajan<span className="text-brand-cyan font-extrabold">.dev</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const linkId = link.href.substring(1);
              const isActive = link.href.startsWith("/")
                ? pathname === link.href
                : pathname === "/" && activeSection === linkId;
              return (
                <a
                  key={link.name}
                  href={resolveHref(link.href)}
                  className={`relative px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-medium tracking-wide transition-colors whitespace-nowrap ${
                    isActive ? "text-brand-cyan" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 h-0.5 bg-brand-cyan shadow-[0_0_8px_#00F5FF]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
            
            {/* Terminal Option */}
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent("toggle-terminal"));
              }}
              className="px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-medium tracking-wide text-gray-400 hover:text-brand-cyan transition-colors duration-300 flex items-center gap-1 cursor-pointer font-mono whitespace-nowrap"
            >
              <span className="text-brand-cyan font-bold">&gt;_</span>
              <span>Terminal</span>
            </button>
          </div>

          {/* CTAs / Social Shortcut */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <a
              href={resolveHref("#contact-form")}
              className="px-4 py-2 rounded-full text-xs font-semibold tracking-wider text-brand-cyan border border-brand-cyan/20 hover:border-brand-cyan hover:bg-brand-cyan/10 hover:shadow-[0_0_15px_rgba(0,245,255,0.2)] transition-all duration-300 whitespace-nowrap"
            >
              HIRE ME
            </a>

            <a href="/" className="cursor-pointer ml-1 group-hover:opacity-100 transition-opacity">
              <img
                src="/assets/watermark_logo_light.png"
                alt="Krish Mahajan Watermark"
                className="h-8 w-auto object-contain opacity-40 select-none filter drop-shadow-[0_0_6px_rgba(0,245,255,0.15)] transition-opacity hover:opacity-100"
              />
            </a>
          </div>

          {/* Mobile/Tablet Menu Toggle & Watermark */}
          <div className="flex lg:hidden items-center gap-3">
            <a href="/" className="cursor-pointer transition-opacity hover:opacity-100">
              <img
                src="/assets/watermark_logo_light.png"
                alt="Krish Mahajan Watermark"
                className="h-7 w-auto object-contain opacity-50 select-none"
              />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (placed absolutely inside the fixed navbar container for gapless layout) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 w-full z-30 bg-[#050816]/95 backdrop-blur-xl border-b border-white/10 lg:hidden overflow-y-auto shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-h-[calc(100dvh-70px)]"
            >
              <div className="px-6 py-8 flex flex-col gap-4">
                {navLinks.map((link) => {
                  const linkId = link.href.substring(1);
                  const isActive = link.href.startsWith("/")
                    ? pathname === link.href
                    : pathname === "/" && activeSection === linkId;
                  return (
                    <a
                      key={link.name}
                      href={resolveHref(link.href)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-3 text-base font-medium tracking-wide border-l-2 pl-4 transition-all flex items-center gap-3.5 ${
                        isActive
                          ? "text-brand-cyan border-brand-cyan bg-brand-cyan/5 shadow-[inset_4px_0_12px_rgba(0,245,255,0.05)]"
                          : "text-gray-400 border-transparent hover:text-white hover:border-white/20"
                      }`}
                    >
                      {linkIcons[link.name]}
                      <span>{link.name}</span>
                    </a>
                  );
                })}
                
                {/* Mobile Terminal Option */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent("toggle-terminal"));
                  }}
                  className="py-3 text-base font-mono font-medium tracking-wide border-l-2 pl-4 text-gray-400 border-transparent hover:text-brand-cyan hover:border-brand-cyan/20 flex items-center gap-3.5 cursor-pointer text-left w-full"
                >
                  <Terminal className="w-4 h-4 text-brand-cyan" />
                  <span>Terminal Mode</span>
                </button>
                <a
                  href={resolveHref("#contact-form")}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 w-full py-3.5 rounded-xl text-center text-sm font-semibold tracking-wider bg-brand-cyan text-black hover:bg-brand-cyan/90 transition-all font-heading shadow-[0_4px_20px_rgba(0,245,255,0.25)]"
                >
                  HIRE ME
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};
