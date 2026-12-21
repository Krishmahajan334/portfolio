"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, FileText, ArrowUpRight, ArrowLeft, Clock, CheckCircle2, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

export default function PatentsPage() {
  return (
    <>
      <div className="cyber-grid-container">
        <div className="cyber-grid" />
        <div className="cyber-torch-leak" />
      </div>

      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white pt-28 pb-24 px-6 relative z-10 overflow-hidden">
        <div className="hidden md:block absolute top-[15%] left-[-10%] w-[450px] h-[450px] bg-brand-cyan/5 blur-[160px] rounded-full pointer-events-none" />
        <div className="hidden md:block absolute bottom-[15%] right-[-10%] w-[450px] h-[450px] bg-brand-purple/5 blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Header */}
          <div className="mb-14">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-widest text-gray-400 hover:text-brand-cyan transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>

            <div className="flex items-center gap-2 mb-3 text-xs font-semibold tracking-widest text-brand-green uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Intellectual Property &amp; Filings</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-4">
              Patents &amp; <span className="shimmer-text-cyan font-extrabold">Design Registrations</span>
            </h1>

            <p className="text-gray-400 max-w-2xl text-base font-light leading-relaxed">
              Official design registrations and active patent filings engineered across embedded hardware, IoT telemetry, and smart utility systems.
            </p>
          </div>

          {/* Granted Patent: Tagtrix */}
          <motion.section
            id="tagtrix-design-patent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 rounded-2xl border border-brand-cyan/25 bg-gradient-to-br from-[#0c102b]/80 to-[#05081c]/90 p-6 sm:p-10 shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/15 border border-brand-green/35 text-brand-green text-xs font-heading font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Design Patent Granted
              </span>
              <span className="text-xs font-mono text-gray-400">
                The Patent Office, Government of India
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
              Tagtrix — RFID-Controlled Shared Utility Controlling Device
            </h2>
            <p className="text-sm text-gray-300 font-light mb-8">
              Registered under the Designs Act, 2000 and Designs Rules, 2001 for an institutional and industrial RFID-based shared utility access and control device.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
              <div className="lg:col-span-7">
                {/* Key Patent Metadata */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-black/30 border border-white/10 mb-6">
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Design No.</p>
                    <p className="text-sm font-mono font-bold text-brand-cyan">482393-001</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Serial No.</p>
                    <p className="text-sm font-mono font-semibold text-white">258943</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Class</p>
                    <p className="text-sm font-mono font-semibold text-white">10-05</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Registration Date</p>
                    <p className="text-sm font-mono font-semibold text-white">02/12/2025</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Date of Issue</p>
                    <p className="text-sm font-mono font-semibold text-white">27/10/2026</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-widest mb-1">Linked Project</p>
                    <p className="text-sm font-semibold text-brand-green">Tagtrix Smart RFID</p>
                  </div>
                </div>

                {/* Proprietors */}
                <div>
                  <p className="text-[10px] font-heading font-bold text-gray-400 uppercase tracking-widest mb-3">
                    Registered Proprietors
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "DKTE Society's Textile and Engineering Institute",
                      "Krish Mahajan",
                      "Anshika Sharma",
                      "Aishwarya Aravind Chougule",
                      "Suyog Bapuso Rayjadhav",
                      "Manjunath Ramesh Rawal",
                    ].map((name) => (
                      <span
                        key={name}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact Certificate Preview Window */}
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden border border-brand-cyan/25 bg-[#03050e] shadow-xl">
                  <div className="px-3.5 py-2 border-b border-white/10 bg-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 truncate">
                      CER-482393-001.pdf
                    </span>
                    <a
                      href="/certificates/CER-482393-001.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-cyan hover:text-white inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Open PDF</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <a
                    href="/certificates/CER-482393-001.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative w-full aspect-[3/4] bg-[#0b0f1f] group overflow-hidden"
                  >
                    <Image
                      src="/certificates/CER-482393-001-preview.png"
                      alt="Design Patent Certificate 482393-001"
                      fill
                      className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-6 border-t border-white/10">
              <a
                href="/certificates/CER-482393-001.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-cyan text-black text-xs font-heading font-bold uppercase tracking-wider hover:bg-brand-cyan/90 transition-all shadow-[0_4px_20px_rgba(0,245,255,0.2)]"
              >
                <FileText className="w-4 h-4" />
                <span>View Certificate PDF</span>
              </a>

              <a
                href="https://github.com/Krishmahajan334/Tagtrix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-heading font-bold uppercase tracking-wider text-white hover:border-brand-cyan/50 transition-all"
              >
                <span>Tagtrix Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.section>

          {/* Applied / In-Progress Patents: AquaSense */}
          <motion.section
            id="aquasense-patents"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-brand-purple/25 bg-gradient-to-br from-[#0c102b]/80 to-[#05081c]/90 p-6 sm:p-10 shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/15 border border-brand-purple/35 text-purple-300 text-xs font-heading font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                Design &amp; Utility Patents Applied
              </span>
              <span className="text-xs font-mono text-gray-400">
                In Working Stage — Prototype Development
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
              AquaSense — IoT Smart Water Diagnostics System
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
              <div className="lg:col-span-7">
                <p className="text-sm text-gray-300 font-light mb-6 leading-relaxed">
                  Both <strong className="text-white font-semibold">Design Patent</strong> and <strong className="text-white font-semibold">Utility Patent</strong> applications have been filed for AquaSense and are currently in the working stage alongside active prototype development.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-black/30 border border-white/10">
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-purple mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-heading font-bold text-white uppercase tracking-wider mb-1">Design Patent</p>
                      <p className="text-xs text-gray-400">Applied — Hardware enclosure &amp; multi-sensor node architecture</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-heading font-bold text-white uppercase tracking-wider mb-1">Utility Patent</p>
                      <p className="text-xs text-gray-400">Applied — In working stage for prototype development &amp; automated valve control</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AquaSense Patent Schematic Preview */}
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden border border-brand-purple/25 bg-[#03050e] shadow-xl">
                  <div className="px-3.5 py-2 border-b border-white/10 bg-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 truncate">
                      AquaSense — FIGURE 1
                    </span>
                    <a
                      href="/certificates/aquasense-figure-1.jpg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-purple hover:text-white inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <a
                    href="/certificates/aquasense-figure-1.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative w-full aspect-[4/3] bg-white group overflow-hidden"
                  >
                    <Image
                      src="/certificates/aquasense-figure-1.jpg"
                      alt="AquaSense Patent Schematic Figure 1"
                      fill
                      className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-6 border-t border-white/10">
              <a
                href="https://github.com/Krishmahajan334/AquaSense"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-heading font-bold uppercase tracking-wider text-white hover:border-brand-purple/50 transition-all"
              >
                <span>AquaSense Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </>
  );
}

