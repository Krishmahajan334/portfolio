"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Download, ArrowRight } from "lucide-react";
import Image from "next/image";
import { TiltCard } from "./TiltCard";

interface StorySummaryProps {
  showReadMore?: boolean;
}

export const StorySummary: React.FC<StorySummaryProps> = ({ showReadMore = false }) => {
  const [downloading, setDownloading] = useState(false);

  const triggerDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/Krish_Mahajan_Resume_P.pdf";
      link.setAttribute("download", "Krish_Mahajan_Resume_P.pdf");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => {
        setDownloading(false);
      }, 1500);
    }, 2000);
  };

  return (
    <section
      className={
        showReadMore
          ? "relative w-full py-20 md:py-28 bg-[#050816] px-6 overflow-hidden"
          : ""
      }
    >
      <div className={showReadMore ? "max-w-6xl mx-auto relative z-10" : ""}>
        {/* Top Header Block */}
        <div className="text-center md:text-left mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start gap-2 mb-3 text-xs font-semibold tracking-widest text-brand-green uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curiosity to Code</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white"
          >
            Decoding My <span className="shimmer-text-cyan font-extrabold">Story</span>
          </motion.h2>
        </div>

        {/* Intro Visionary Summary Row */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            showReadMore ? "" : "mb-24 md:mb-32"
          }`}
        >
          {/* 3D Passport Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex justify-center"
          >
            <TiltCard maxTilt={15}>
              <div className="relative group w-64 h-64 sm:w-72 sm:h-72 rounded-2xl p-1 bg-gradient-to-br from-brand-cyan/20 via-transparent to-brand-purple/20 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan via-brand-cyan/40 to-brand-purple opacity-20 group-hover:opacity-100 transition-opacity duration-700 blur" />
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#03050e] border border-white/10 flex justify-center items-center group-hover:border-brand-cyan/50 transition-all duration-500">
                  <Image
                    src="/IMG_7469.PNG"
                    alt="Krish Mahajan Child Scientist & CS Engineer"
                    fill
                    className="object-cover object-top scale-100 group-hover:scale-105 group-hover:brightness-110 filter transition-all duration-700"
                    sizes="(max-w-768px) 100vw, 280px"
                    priority
                  />
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Visionary Introduction Card */}
          <div className="lg:col-span-8 flex flex-col items-start gap-6 text-left">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white leading-tight"
            >
              Driven by <span className="text-brand-cyan">Applied Science</span>, engineered for <span className="text-brand-green">impact</span>.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gray-300 font-sans font-light text-base sm:text-lg leading-relaxed"
            >
              My coding philosophy is rooted in a growth mindset, experimentation, and scientific curiosity. From assembling labs in my bedroom to presenting at NITI Aayog showcases and writing scalable multi-threaded scrapers, I design robust full-stack software and firmware systems with the ambitious perspective of a future technology leader and product architect.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 w-full border-t border-white/5 pt-6 mt-2"
            >
              <button
                onClick={triggerDownload}
                disabled={downloading}
                className="w-full sm:w-auto justify-center relative overflow-hidden flex items-center gap-3 px-6 py-3 rounded-full border border-brand-cyan bg-brand-cyan/5 text-brand-cyan font-semibold hover:bg-brand-cyan hover:text-black hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all duration-300 font-heading select-none cursor-pointer disabled:opacity-50"
              >
                {downloading && (
                  <motion.div
                    className="absolute top-0 left-0 w-full h-[2px] bg-brand-cyan shadow-[0_0_10px_#00F5FF]"
                    animate={{ y: [0, 48, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <Download className={`w-5 h-5 ${downloading ? "animate-bounce" : ""}`} />
                <span>
                  {downloading ? "CYBER-SCANNING RESUME..." : "DOWNLOAD RESUME"}
                </span>
              </button>

              {showReadMore && (
                <a
                  href="#about"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white font-semibold hover:border-brand-green hover:text-brand-green hover:bg-brand-green/10 transition-all duration-300 font-heading"
                >
                  <span>READ FULL STORY</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

